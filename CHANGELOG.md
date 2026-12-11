# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).



## [3.0.0-alpha.5](https://github.com/rokucommunity/roku-test-automation/compare/3.0.0-alpha.4...v3.0.0-alpha.5) - 2026-12-11
### Changed
 - Security enhancements ([#193](https://github.com/rokucommunity/roku-test-automation/pull/193), [#195](https://github.com/rokucommunity/roku-test-automation/pull/195), [#196](https://github.com/rokucommunity/roku-test-automation/pull/196), [#198](https://github.com/rokucommunity/roku-test-automation/pull/198), [#203](https://github.com/rokucommunity/roku-test-automation/pull/203), [#204](https://github.com/rokucommunity/roku-test-automation/pull/204), [#206](https://github.com/rokucommunity/roku-test-automation/pull/206), [#207](https://github.com/rokucommunity/roku-test-automation/pull/207))
 - Reduce log level for log when depth is greater than max depth ([#201](https://github.com/rokucommunity/roku-test-automation/pull/201))
 - upgrade to [roku-deploy@4.0.0-alpha.10](https://github.com/rokucommunity/roku-deploy/blob/v4.0.0-alpha.10/CHANGELOG.md#400-alpha10---2026-10-20). Notable changes since 4.0.0-alpha.8:
     - Add RceManagementApiError with the server's error code and message ([#454](https://github.com/rokucommunity/roku-deploy/pull/454))
     - Add createSocket and getDestPath to the RokuDeploy class ([#436](https://github.com/rokucommunity/roku-deploy/pull/436))
     - Accept --esn, --instanceUrl and --rceToken on every device command ([#449](https://github.com/rokucommunity/roku-deploy/pull/449))
     - Reject unknown CLI commands and options ([#447](https://github.com/rokucommunity/roku-deploy/pull/447))
     - Security enhancements ([#431](https://github.com/rokucommunity/roku-deploy/pull/431), [#440](https://github.com/rokucommunity/roku-deploy/pull/440), [#446](https://github.com/rokucommunity/roku-deploy/pull/446))
     - Give device methods named result types instead of raw HttpResponse ([#417](https://github.com/rokucommunity/roku-deploy/pull/417))
     - Map CLI --host and sideload --dir onto the library's options ([#434](https://github.com/rokucommunity/roku-deploy/pull/434))
     - Fix per-device settings being silently ignored in the devices registry ([#414](https://github.com/rokucommunity/roku-deploy/pull/414))
     - Absorb the abort error when terminating a rejected ECP websocket ([#428](https://github.com/rokucommunity/roku-deploy/pull/428))
 - upgrade to [@rokucommunity/bslint@0.8.49](https://github.com/rokucommunity/bslint/blob/v0.8.49/CHANGELOG.md#0849---2026-12-11). Notable changes since 0.8.46:
     - Security enhancements ([#206](https://github.com/rokucommunity/bslint/pull/206), [#218](https://github.com/rokucommunity/bslint/pull/218), [#221](https://github.com/rokucommunity/bslint/pull/221), [#223](https://github.com/rokucommunity/bslint/pull/223), [#234](https://github.com/rokucommunity/bslint/pull/234), [#242](https://github.com/rokucommunity/bslint/pull/242), [#247](https://github.com/rokucommunity/bslint/pull/247), [#255](https://github.com/rokucommunity/bslint/pull/255))
     - docs: fix typos in README ([#251](https://github.com/rokucommunity/bslint/pull/251))
     - Fix uninitialised var false positive for shorthand calls in nested namespaces ([#245](https://github.com/rokucommunity/bslint/pull/245))
     - Fix unused-variable false positive for loop-carried reads in nested loops ([#225](https://github.com/rokucommunity/bslint/pull/225))
 - upgrade to [brighterscript@0.73.9](https://github.com/rokucommunity/brighterscript/blob/v0.73.9/CHANGELOG.md#0739---2026-12-11). Notable changes since 0.73.3:
     - Security enhancements ([#1804](https://github.com/rokucommunity/brighterscript/pull/1804), [#1805](https://github.com/rokucommunity/brighterscript/pull/1805), [#1854](https://github.com/rokucommunity/brighterscript/pull/1854), [#1873](https://github.com/rokucommunity/brighterscript/pull/1873), [#1875](https://github.com/rokucommunity/brighterscript/pull/1875), [#1882](https://github.com/rokucommunity/brighterscript/pull/1882), [#1951](https://github.com/rokucommunity/brighterscript/pull/1951), [#1955](https://github.com/rokucommunity/brighterscript/pull/1955), [#1974](https://github.com/rokucommunity/brighterscript/pull/1974), [#2014](https://github.com/rokucommunity/brighterscript/pull/2014))
     - Give `AND` higher precedence than OR in the parser ([#1999](https://github.com/rokucommunity/brighterscript/pull/1999))
     - docs: Added a docs website ([#1991](https://github.com/rokucommunity/brighterscript/pull/1991), [#2001](https://github.com/rokucommunity/brighterscript/pull/2001))
     - Short-circuit indexed and xml attribute gets in `??` and ternary ([#1984](https://github.com/rokucommunity/brighterscript/pull/1984))
     - Scrape roku docs from the dev-doc gitlab repo ([#1981](https://github.com/rokucommunity/brighterscript/pull/1981))
     - Respect `--project` path when running `bsc --init` (#1941) ([#1957](https://github.com/rokucommunity/brighterscript/pull/1957))
     - Prevent self-named namespaced const from resolving to itself in hover and definition (#1940) ([#1949](https://github.com/rokucommunity/brighterscript/pull/1949))
     - Honor `.git/info/exclude` when filtering LSP paths ([#1943](https://github.com/rokucommunity/brighterscript/pull/1943))
     - Fix "Maximum call stack size exceeded" when transpiling very large classes and blocks ([#1937](https://github.com/rokucommunity/brighterscript/pull/1937))
     - Add component-scope coverage for recursive const resolution ([#1904](https://github.com/rokucommunity/brighterscript/pull/1904))
     - Add `bsc --init` to create a new bsconfig.json ([#1892](https://github.com/rokucommunity/brighterscript/pull/1892))
     - Allow a namespaced const to reference an outer symbol with the same name ([#1905](https://github.com/rokucommunity/brighterscript/pull/1905))
     - Add `...` (DotDotDot) token to the lexer ([#1896](https://github.com/rokucommunity/brighterscript/pull/1896))
     - Fix crash stripping sourceMappingURL comment from non-transpiled files ([#1821](https://github.com/rokucommunity/brighterscript/pull/1821))
     - Tolerate older BrsTranspileState in continue back-transpile ([#1812](https://github.com/rokucommunity/brighterscript/pull/1812))
     - Locate the super() call when injecting field initializers ([#1803](https://github.com/rokucommunity/brighterscript/pull/1803))



## [3.0.0-alpha.4](https://github.com/rokucommunity/roku-test-automation/compare/3.0.0-alpha.3...v3.0.0-alpha.4) - 2026-09-18
### Changed
 - Security enhancements ([#190](https://github.com/rokucommunity/roku-test-automation/pull/190))
 - upgrade to [roku-deploy@4.0.0-alpha.8](https://github.com/rokucommunity/roku-deploy/blob/master/CHANGELOG.md#400-alpha8---2026-09-18). Notable changes since 4.0.0-alpha.6:
     - Security enhancements ([#422](https://github.com/rokucommunity/roku-deploy/pull/422))
     - sendEcpRequest: take a single options object ([#413](https://github.com/rokucommunity/roku-deploy/pull/413))



## [3.0.0-alpha.3](https://github.com/rokucommunity/roku-test-automation/compare/3.0.0-alpha.2...v3.0.0-alpha.3) - 2026-09-09
### Added
 - Add `waitForDeviceOnline` method to `RokuDevice` class ([#187](https://github.com/rokucommunity/roku-test-automation/pull/187))
### Changed
 - Security enhancements ([#186](https://github.com/rokucommunity/roku-test-automation/pull/186), [#188](https://github.com/rokucommunity/roku-test-automation/pull/188))
 - upgrade to [roku-deploy@4.0.0-alpha.6](https://github.com/rokucommunity/roku-deploy/blob/master/CHANGELOG.md#400-alpha6---2026-09-08). Notable changes since 4.0.0-alpha.5:
     - Migrate RCE routes to /api/v0/input and the 8060 port proxy ([#396](https://github.com/rokucommunity/roku-deploy/pull/396))
     - Align on RCE camelCase convention ([#369](https://github.com/rokucommunity/roku-deploy/pull/369))
     - Validate device configs specify exactly one targeting identifier ([#388](https://github.com/rokucommunity/roku-deploy/pull/388))
     - Add format property to CaptureScreenshotResult ([#386](https://github.com/rokucommunity/roku-deploy/pull/386))
 - upgrade to [@rokucommunity/bslint@0.8.45](https://github.com/rokucommunity/bslint/blob/master/CHANGELOG.md#0845---2026-09-02). Notable changes since 0.8.44:
     - fix: restrict CreateObject component usage detection ([#197](https://github.com/rokucommunity/bslint/pull/197))
     - Security enhancements ([#196](https://github.com/rokucommunity/bslint/pull/196), [#198](https://github.com/rokucommunity/bslint/pull/198))
 - upgrade to [brighterscript@0.73.3](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0733---2026-09-09). Notable changes since 0.73.1:
     - Security enhancements ([#1796](https://github.com/rokucommunity/brighterscript/pull/1796))



## [3.0.0-alpha.2](https://github.com/rokucommunity/roku-test-automation/compare/3.0.0-alpha.1...v3.0.0-alpha.2) - 2026-09-02
### Changed
 - chore: Add device health checks to on-device test suites ([#184](https://github.com/rokucommunity/roku-test-automation/pull/184))
 - chore: Fix bslint config resolution in the language server, bump brighterscript to 0.73.0 ([#182](https://github.com/rokucommunity/roku-test-automation/pull/182))
 - Security enhancements ([#183](https://github.com/rokucommunity/roku-test-automation/pull/183))
 - upgrade to [brighterscript@0.73.1](https://github.com/rokucommunity/brighterscript/blob/master/CHANGELOG.md#0731---2026-09-02). Notable changes since 0.72.5:



## [3.0.0-alpha.1](https://github.com/rokucommunity/roku-test-automation/compare/3.0.0-alpha.0...v3.0.0-alpha.1) - 2026-08-28
### Added
 - Roku Cloud Emulator (RCE) device support ([#177](https://github.com/rokucommunity/roku-test-automation/pull/177))
### Changed
 - Security enhancements ([#176](https://github.com/rokucommunity/roku-test-automation/pull/176))
 - upgrade to [roku-deploy@4.0.0-alpha.5](https://github.com/rokucommunity/roku-deploy/blob/master/CHANGELOG.md#400-alpha5---2026-08-28). Notable changes since 3.17.6:
     - Roku Cloud Emulator support ([#331](https://github.com/rokucommunity/roku-deploy/pull/331))
### Fixed
 - fix: Update type checks in RTA helper functions for improved accuracy ([#171](https://github.com/rokucommunity/roku-test-automation/pull/171))



## [3.0.0-alpha.0](https://github.com/rokucommunity/roku-test-automation/compare/2.2.2...v3.0.0-alpha.0) - 2026-06-23
### Changed
 - Project restructure ([#165](https://github.com/rokucommunity/roku-test-automation/pull/165))
 - Code changes for v3.0.0 ([#160](https://github.com/rokucommunity/roku-test-automation/pull/160))
 - chore: CHANGELOG for 2.x releases ([#166](https://github.com/rokucommunity/roku-test-automation/pull/166))
 - chore: Add CI and release workflows, enable device testing and build/lint/test checks in CI ([#159](https://github.com/rokucommunity/roku-test-automation/pull/159))
 - chore: Security enhancements ([#168](https://github.com/rokucommunity/roku-test-automation/pull/168))
### Removed
 - Remove appUI base now that we can get proper key paths during initial app-ui retrieval ([#156](https://github.com/rokucommunity/roku-test-automation/pull/156))



## [2.2.2](https://github.com/rokucommunity/roku-test-automation/compare/v2.2.1...v2.2.2) - 2026-03-26
### Added
 - documentation for ECP and `OnDeviceComponent` methods ([#154](https://github.com/rokucommunity/roku-test-automation/pull/154))
### Changed
 - upgrade to [brighterscript@0.70.3](https://github.com/rokucommunity/brighterscript) (from 0.65.10) ([#155](https://github.com/rokucommunity/roku-test-automation/pull/155))
### Fixed
 - stack overflow in recursive associative array and array node fields ([#155](https://github.com/rokucommunity/roku-test-automation/pull/155))



## [2.2.1](https://github.com/rokucommunity/roku-test-automation/compare/v2.2.0...v2.2.1) - 2025-09-09
Maintenance release; no functional changes.



## [2.2.0](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.13...v2.2.0) - 2025-09-09
### Added
 - `getAppUI` support, including proper key paths during the initial app-ui retrieval, plus `getRootsCount`, `assignElementIdOnAllNodes`, and `convertKeyPathToSceneKeyPath` ([#150](https://github.com/rokucommunity/roku-test-automation/pull/150))
 - `onFieldChangeRepeat` support, allowing a field to be observed continuously until an explicit cancel function is called with the request id ([#145](https://github.com/rokucommunity/roku-test-automation/pull/145))
### Changed
 - rework response/request handling to support multiple response request types, renaming `onFieldChange` vs `onFieldChangeRepeat` ([#149](https://github.com/rokucommunity/roku-test-automation/pull/149))
 - don't send the `appUIResponse` to the device, with extra checks for large requests being printed ([#150](https://github.com/rokucommunity/roku-test-automation/pull/150))
### Fixed
 - `calculateSceneBoundingRects` to properly handle nodes with offset children content ([#150](https://github.com/rokucommunity/roku-test-automation/pull/150))
 - row title key path bug ([#150](https://github.com/rokucommunity/roku-test-automation/pull/150))
 - issue that caused the repeat observer to be removed randomly before it was supposed to ([#145](https://github.com/rokucommunity/roku-test-automation/pull/145))



## [2.0.13](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.12...v2.0.13) - 2025-04-02
Maintenance release; no functional changes.



## [2.0.12](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.11...v2.0.12) - 2025-04-01
### Fixed
 - port bug in `NetworkProxy` and added the `stoppable` dependency ([#148](https://github.com/rokucommunity/roku-test-automation/pull/148))



## [2.0.11](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.10...v2.0.11) - 2025-03-17
### Added
 - `sendLongKeypress` support, requiring press-and-hold callers to specify a press/hold duration ([#146](https://github.com/rokucommunity/roku-test-automation/pull/146))
 - support for automatically choosing a port if one isn't provided in `NetworkProxy.start()`, plus a `removeCallback` function in `processRequest`/`processResponse` args to simplify cleanup ([#146](https://github.com/rokucommunity/roku-test-automation/pull/146))
 - support for getting `query` and `requestBody` (made optional to reflect that it won't always be available) ([#146](https://github.com/rokucommunity/roku-test-automation/pull/146))
 - support for alpha builds ([#147](https://github.com/rokucommunity/roku-test-automation/pull/147))
### Changed
 - removed the `http-network-proxy` dependency in favor of using `http-proxy-middleware` directly ([#147](https://github.com/rokucommunity/roku-test-automation/pull/147))
### Fixed
 - potential crash if a set value doesn't get a valid base ([#146](https://github.com/rokucommunity/roku-test-automation/pull/146))



## [2.0.10](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.9...v2.0.10) - 2024-09-19
### Changed
 - switched to using `postman-request` for `generateScreenshot` to work around a bug in a new version of vscode ([#144](https://github.com/rokucommunity/roku-test-automation/pull/144))



## [2.0.9](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.8...v2.0.9) - 2024-09-05
### Added
 - `field` to `getValue` ([#143](https://github.com/rokucommunity/roku-test-automation/pull/143))
### Fixed
 - usage of `field` on `onFieldChangeOnce` ([#143](https://github.com/rokucommunity/roku-test-automation/pull/143))



## [2.0.8](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.7...v2.0.8) - 2024-09-05
### Added
 - ability to pass `field` to `onFieldChangeOnce`, plus contributing and getting-help info in the readme ([#142](https://github.com/rokucommunity/roku-test-automation/pull/142))
### Fixed
 - debug logging that displayed the wrong month ([#141](https://github.com/rokucommunity/roku-test-automation/pull/141))



## [2.0.7](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.6...v2.0.7) - 2024-05-08
### Added
 - `isSubtype` request type ([#139](https://github.com/rokucommunity/roku-test-automation/pull/139))



## [2.0.6](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.5...v2.0.6) - 2024-04-22
### Added
 - `createChild` and `removeNode` request types ([#138](https://github.com/rokucommunity/roku-test-automation/pull/138))
### Changed
 - quit using `success` in the response for knowing whether a request failed, in favor of explicit error handling ([#138](https://github.com/rokucommunity/roku-test-automation/pull/138))



## [2.0.5](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.4...v2.0.5) - 2024-04-08
### Changed
 - switched to using `split` instead of `tokenize` for a speed improvement ([#136](https://github.com/rokucommunity/roku-test-automation/pull/136))
### Fixed
 - prevent incomplete requests from being handled by also checking string payload size in addition to binary size ([#137](https://github.com/rokucommunity/roku-test-automation/pull/137))



## [2.0.4](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.3...v2.0.4) - 2024-03-27
### Changed
 - no longer import `path` and removed `filenamify` to avoid issues when used inside the vscode extension, added unit tests for `getTestTitlePath` ([#135](https://github.com/rokucommunity/roku-test-automation/pull/135))



## [2.0.3](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.2...v2.0.3) - 2024-03-22
### Added
 - `getRtaConfig` to allow getting the full config from components ([#132](https://github.com/rokucommunity/roku-test-automation/pull/132))
### Changed
 - improved test screenshot file naming ([#132](https://github.com/rokucommunity/roku-test-automation/pull/132))
### Fixed
 - bug introduced in Roku OS 13.0 ([#132](https://github.com/rokucommunity/roku-test-automation/pull/132))



## [2.0.2](https://github.com/rokucommunity/roku-test-automation/compare/v2.0.1...v2.0.2) - 2024-02-28
### Added
 - `createPackage` and `publish` to `RokuDevice` to avoid parallel testing issues, plus passing `deviceSelector` from `setupEnvironmentFromConfigFile` ([#129](https://github.com/rokucommunity/roku-test-automation/pull/129))
 - `LICENSE` file and switched the license to MIT to standardize with rokucommunity repos ([#128](https://github.com/rokucommunity/roku-test-automation/pull/128))
### Fixed
 - return base if `keyPath` is empty rather than falling back ([#128](https://github.com/rokucommunity/roku-test-automation/pull/128))



## [2.0.1](https://github.com/rokucommunity/roku-test-automation/compare/v0.0.1...v2.0.1) - 2024-01-05
The 2.0 release is a major rewrite of roku-test-automation. The list below highlights the most notable user-facing changes that landed across the 2.0.0 beta series ([#71](https://github.com/rokucommunity/roku-test-automation/pull/71)).
### Added
 - retry logic for ECP requests, returning a clearer error on failure ([#123](https://github.com/rokucommunity/roku-test-automation/pull/123))
 - support for `sceneSubBoundingRect` and other functions requiring params ([#119](https://github.com/rokucommunity/roku-test-automation/pull/119))
 - `isShowingOnScreen` request type ([#108](https://github.com/rokucommunity/roku-test-automation/pull/108))
 - support for extending/inheriting `rta-config.json` ([#107](https://github.com/rokucommunity/roku-test-automation/pull/107))
 - `getApplicationStartTime` request type ([#103](https://github.com/rokucommunity/roku-test-automation/pull/103))
 - Suitest integration, `getNodesWithProperties`, and the ability to add child nodes via `setValue` ([#81](https://github.com/rokucommunity/roku-test-automation/pull/81))
 - `findNodesAtLocation` request type ([#93](https://github.com/rokucommunity/roku-test-automation/pull/93))
 - `ResponsivenessTesting` functionality ([#85](https://github.com/rokucommunity/roku-test-automation/pull/85))
 - file system support (`readFile`/`writeFile`) over the new TCP socket connection ([#77](https://github.com/rokucommunity/roku-test-automation/pull/77))
 - `nodeRef` base type for accessing nodes ([#46](https://github.com/rokucommunity/roku-test-automation/pull/46))
### Changed
 - switched device communication to a TCP socket and reworked request/response handling for reliability ([#77](https://github.com/rokucommunity/roku-test-automation/pull/77))
 - moved configuration into `rta-config.json` with full validation via ajv, supporting multiple devices ([#17](https://github.com/rokucommunity/roku-test-automation/pull/17))
 - renamed `observeField` to `onFieldChangeOnce` and consolidated request/response naming ([#71](https://github.com/rokucommunity/roku-test-automation/pull/71))
 - renamed `keyPress` to `keypress` and switched `ECPKeys` to `ECP.Key` ([#106](https://github.com/rokucommunity/roku-test-automation/pull/106))
 - renamed the `server` folder to `client` ([#78](https://github.com/rokucommunity/roku-test-automation/pull/78))
 - `componentGlobalAAKeyPath` work and internal prefixing of on-device functions with `RTA_` ([#105](https://github.com/rokucommunity/roku-test-automation/pull/105))
### Fixed
 - `getFocusedNode` to not return a node when the focused node is an ArrayGrid child ([#102](https://github.com/rokucommunity/roku-test-automation/pull/102))
 - edge cases in `setValue` and `onFieldChangeOnce` ([#109](https://github.com/rokucommunity/roku-test-automation/pull/109))
 - update the device config when updating the ECP config ([#104](https://github.com/rokucommunity/roku-test-automation/pull/104))
 - path-inclusion issue when used inside the vscode extension ([#110](https://github.com/rokucommunity/roku-test-automation/pull/110))
