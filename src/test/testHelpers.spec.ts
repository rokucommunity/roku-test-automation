import * as fsExtra from 'fs-extra';
import type { DeployOptions, EcpResponse } from '../RokuDevice';
import { parseEcpResponse } from '../EcpXml';
import * as path from 'path';
import * as dotenv from 'dotenv';

import { utils } from '../utils';
import { RokuDevice } from '../RokuDevice';

const repoRootDir = path.resolve(__dirname, '../../');

export function setupTestEnvironment() {
	//load environment variables from a .env file at the root of the repo
	const dotEnvPath = path.resolve(repoRootDir, '.env');
	if (fsExtra.existsSync(dotEnvPath)) {
		dotenv.config({
			path: dotEnvPath,
			override: true,
			processEnv: process.env,
			quiet: true
		});
	}

	const configFilePath = path.resolve(repoRootDir, 'testProject/rta-config.json');
	const config = utils['getConfigFromConfigFileCore'](configFilePath);
	if (process.env.ROKU_RCE_DEVICE_ID && process.env.ROKU_RCE_TOKEN && process.env.ROKU_RCE_PASSWORD) {
		//target a Roku Cloud Emulator device instead of a local one
		config.RokuDevice.devices = [{
			id: Number(process.env.ROKU_RCE_DEVICE_ID),
			rceToken: process.env.ROKU_RCE_TOKEN,
			password: process.env.ROKU_RCE_PASSWORD
		}];
	} else if (process.env.ROKU_HOST && process.env.ROKU_PASSWORD) {
		if (config.RokuDevice?.devices) {
			//override the host and password with environment variables so CI/CD unit tests actually work
			config.RokuDevice.devices = config.RokuDevice.devices.map(x => ({
				...x,
				host: process.env.ROKU_HOST as string,
				password: process.env.ROKU_PASSWORD as string
			}));
		}
	}
	//if we don't have a device address or password, fail here so our tests have better error messages
	const devices = config.RokuDevice?.devices ?? [];
	if (devices.length === 0 || devices.some(x => !(utils.isLocalDeviceConfig(x) || utils.isRceDeviceConfig(x)) || !x.password)) {
		throw new Error(
			`Missing Roku device address and/or password. Set ROKU_HOST and ROKU_PASSWORD (or ROKU_RCE_DEVICE_ID, ROKU_RCE_TOKEN, and ROKU_RCE_PASSWORD for a cloud emulator device) in "${path.join(repoRootDir, '.env')}" or update the host & password in "${configFilePath}".`
		);
	}
	utils.setupEnvironmentFromConfig(config);

	return config;
}

/**
 * A RokuDevice used only by the device-health helpers below. Deliberately constructed here rather
 * than imported from `../index`: importing the barrel pulls the whole library (OnDeviceComponent,
 * NetworkProxy, etc) into the unit test run, which drags all of it into the nyc coverage report even
 * though the unit tests don't exercise it. Created lazily so it reads config after setupTestEnvironment.
 */
let healthCheckDevice: RokuDevice | undefined;
function getHealthCheckDevice() {
	if (!healthCheckDevice) {
		healthCheckDevice = new RokuDevice();
	}
	return healthCheckDevice;
}

/**
 * Send a couple of Home presses to clear any foreground app/screensaver, so the next test starts from
 * a known state instead of whatever the previous test left on screen.
 */
export async function pressHomeButton(): Promise<void> {
	const healthDevice = getHealthCheckDevice();
	await healthDevice.sendKeyPress('Home');
	await utils.sleep(100);
	await healthDevice.sendKeyPress('Home');
	await utils.sleep(100);
}

/**
 * Suite-level device health gate: make sure the device is actually reachable and responsive, then
 * return it to the home screen so the suite starts from a known state instead of whatever the
 * previous suite left running. Call this from a `before` hook, ahead of any deploy/launch.
 */
export async function ensureDeviceIsReady(): Promise<void> {
	await getHealthCheckDevice().waitForDeviceOnline(90_000, 2000, 0);
	await pressHomeButton();

	//Home alone doesn't always clear system flows (e.g. a CI device left on `ui-location="peripheral_setup"` after a
	//firmware update). Try backing out of them, and log loudly if the device still isn't on the plain home screen.
	const activeApp = await getActiveAppSafe();
	if (activeApp?.type === 'home' && activeApp.uiLocation && activeApp.uiLocation !== 'home') {
		const healthDevice = getHealthCheckDevice();
		for (let i = 0; i < 3; i++) {
			await healthDevice.sendKeyPress('Back');
			await utils.sleep(300);
		}
		await pressHomeButton();
		console.log(`[device-health] device was on ui-location "${activeApp.uiLocation}" after pressing Home; tried backing out. ${await describeDeviceState()}`);
	}
}

/**
 * Deploy the test project and confirm the device actually installed and is running it.
 *
 * roku-deploy treats any HTTP 200 from plugin_install as success unless the body is a compile error, so a device that
 * accepts the upload but never installs it still "succeeds" here. Every ODC test then burns its full timeout waiting
 * on port 50000, and a run that should fail in seconds takes ~25 minutes with 100+ identical timeouts. Verifying up
 * front turns that into one clear failure per suite, with the device state in the message. Redeploys once first.
 */
export async function deployTestChannel(device: RokuDevice, options: DeployOptions, attempts = 2): Promise<void> {
	let lastMessage: string | undefined;
	for (let attempt = 1; attempt <= attempts; attempt++) {
		const result = await device.deploy(options);
		lastMessage = result?.message;
		if (await waitForDevChannelToBeActive(20_000)) {
			return;
		}
		console.log(`[device-health] deploy attempt ${attempt}/${attempts} reported "${lastMessage}" but the dev channel is not running. ${await describeDeviceState()}`);
		await pressHomeButton();
	}
	throw new Error(`The dev channel was not running after ${attempts} deploy attempt(s) (last sideload result: "${lastMessage}"). The device may need a manual reboot. ${await describeDeviceState()}`);
}

/**
 * Poll until the dev channel is the active app. A sideload normally launches it on its own; if it's installed but not
 * running halfway through the wait, launch it explicitly.
 */
async function waitForDevChannelToBeActive(timeoutMs: number): Promise<boolean> {
	const healthDevice = getHealthCheckDevice();
	const startTime = Date.now();
	let launched = false;
	while (Date.now() - startTime < timeoutMs) {
		if ((await getActiveAppSafe())?.id === 'dev') {
			return true;
		}
		if (!launched && Date.now() - startTime > timeoutMs / 2 && await isDevChannelInstalled()) {
			launched = true;
			try {
				await healthDevice.sendEcpPost('launch/dev', { RTA_LAUNCH: 1 });
			} catch { }
		}
		await utils.sleep(500);
	}
	return false;
}

async function getActiveAppSafe(): Promise<{ id?: string; type?: string; title?: string; uiLocation?: string } | undefined> {
	try {
		const response = await getHealthCheckDevice().sendEcpGet('query/active-app', undefined, { retryCount: 1 });
		const app = response.body?.children?.find((x: any) => x.name === 'app');
		if (!app) {
			return undefined;
		}
		return { id: app.attributes?.id, type: app.attributes?.type, title: app.value, uiLocation: app.attributes?.['ui-location'] };
	} catch {
		return undefined;
	}
}

async function isDevChannelInstalled(): Promise<boolean | undefined> {
	try {
		const response = await getHealthCheckDevice().sendEcpGet('query/apps', undefined, { retryCount: 1 });
		return !!response.body?.children?.some((x: any) => x.attributes?.id === 'dev');
	} catch {
		return undefined;
	}
}

/**
 * A one-line summary of what the device is doing, for error messages, so a CI failure log says why without someone
 * having to go poke at the device.
 */
async function describeDeviceState(): Promise<string> {
	const [activeApp, devInstalled] = await Promise.all([getActiveAppSafe(), isDevChannelInstalled()]);
	const appText = activeApp ? `${activeApp.title ?? '?'} (id=${activeApp.id ?? '?'}${activeApp.uiLocation ? `, ui-location=${activeApp.uiLocation}` : ''})` : 'unknown';
	const installedText = devInstalled === undefined ? 'unknown' : String(devInstalled);
	return `Device state: active app=${appText}, dev channel installed=${installedText}.`;
}

/**
 * Per-test device health gate: make sure the device is still reachable and responsive before the next
 * test runs, so a device that's wedged or still coming back online fails here with a clear message
 * instead of surfacing as a confusing failure midway through the test itself.
 *
 * Deliberately does NOT press Home the way the suite-level gate does. Suites that deploy once in
 * `before` and then drive the channel over the ODC socket would have the channel exited out from
 * under them by a per-test Home press.
 */
export async function ensureDeviceIsStillResponsive(): Promise<void> {
	await getHealthCheckDevice().waitForDeviceOnline(90_000, 2000, 0);
}

/**
 * A RokuDevice subclass for use in unit tests. Lets `instanceof RokuDevice`
 * checks pass without making real network calls. Override or stub `sendEcpPost`
 * / `sendEcpGet` from individual tests as needed.
 */
export class FakeRokuDevice extends RokuDevice {
	public sendEcpPost = (() => Promise.resolve(undefined)) as any;
	public sendEcpGet = (() => Promise.resolve(undefined)) as any;
}

export async function getMock(mockFilePath: string) {
	return await fsExtra.readFile(mockFilePath, 'utf8');
}

export async function getTestMock(contextOrSuiteOrString: Mocha.Context | Mocha.Suite | string, extension: MockFileFormat = 'json'): Promise<object | string> {
	let relativePath: string;

	if (typeof contextOrSuiteOrString === 'string') {
		relativePath = `${contextOrSuiteOrString}.${extension}`;
	} else {
		relativePath = utils.generateFileNameForTest(contextOrSuiteOrString, extension, '', '/');
	}

	const mockFilePath = 'src/test/mocks/' + relativePath;

	const mockContents = await getMock(mockFilePath);
	if (extension === 'json') {
		return JSON.parse(mockContents);
	} else {
		return mockContents;
	}
}

export async function getEcpMockResponse(contextOrSuiteOrString: Mocha.Context | Mocha.Suite | string, status = 200): Promise<EcpResponse> {
	const xml = await getTestMock(contextOrSuiteOrString, 'xml') as string;
	const headers = { 'content-type': 'text/xml; charset="utf-8"' };
	//run the real parser over the xml fixture so specs exercise it and consumers get the parsed body shape
	return { status: status, headers: headers, body: parseEcpResponse({ status: status, body: xml, headers: headers }) };
}

declare type MockFileFormat = 'json' | 'xml';
