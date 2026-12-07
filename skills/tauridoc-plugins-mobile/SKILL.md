---
name: tauridoc-plugins-mobile
description: "Tauri v2 official mobile plugins for Android and iOS (biometric also macOS) - barcode-scanner (tauri-plugin-barcode-scanner, scan QR codes or EAN-13 by camera, Format.QRCode, windowed transparent webview, NSCameraUsageDescription), biometric (Face ID, Touch ID, Android fingerprint/iris, checkStatus, authenticate, biometricCipher, NSFaceIDUsageDescription), geolocation (getCurrentPosition, watchPosition, location permissions, ACCESS_FINE_LOCATION, NSLocationWhenInUseUsageDescription), haptics (vibrate, impactFeedback, notificationFeedback, selectionFeedback) and nfc (read/write NFC tags, NDEF records, scan, write, textRecord, uriRecord, NFCReaderUsageDescription, iOS 14 deployment target and entitlements). Use whenever a Tauri mobile app needs camera scanning, biometric login, GPS/location, vibration feedback or NFC, including tauri add commands, #[cfg(mobile)] registration, Info.ios.plist and AndroidManifest entries, mobile capability permissions, and why plugins do nothing on desktop."
---

# Tauri v2 mobile plugins: barcode-scanner, biometric, geolocation, haptics, nfc

These official plugins expose phone hardware to a Tauri v2 app on Android and iOS: the camera as a barcode/QR scanner, biometric authentication, device location, haptic feedback and NFC tag reading/writing. Every plugin page's "Supported Platforms" table lists Full support on Android and iOS and No support on Windows and Linux. macOS is No support for all of them except biometric, which is Full support on macOS. The docs add the crate with `--target 'cfg(any(target_os = "android", target_os = "ios"))'` and register it inside `#[cfg(mobile)]`, so desktop builds simply do not include them. Several require iOS `Info.plist` usage descriptions (and NFC an entitlement plus iOS 14+) or Android manifest entries, and all need capability permissions (the barcode-scanner, geolocation and haptics docs use a `mobile.json` capability with `"platforms": ["iOS", "android"]`).

## Related skills

- `tauridoc-plugins-system` - notification (mobile channels/actions), dialog (mobile pickers), clipboard, os.
- `tauridoc-plugins-desktop` - deep-link (Android App Links / iOS Universal Links), opener, mobile file associations.
- `tauridoc-security` - capabilities with `platforms`, permission identifiers.
- `tauridoc-setup` - Android Studio/Xcode prerequisites, `tauri android` / `tauri ios` dev.
- `tauridoc-plugin-development` - writing Kotlin/Swift plugin code yourself.
- `tauridoc-code-signing` and `tauridoc-distribute` - iOS signing capabilities and store builds.
- `tauridoc-config` - `tauri.conf.json` bundle settings for iOS/Android.

## Selection guide

| Need | Plugin | Notes |
| --- | --- | --- |
| Scan QR codes, EAN-13, Code128, PDF417, DataMatrix... with the camera | barcode-scanner | JS API only |
| Unlock a feature with Face ID / Touch ID / fingerprint / device PIN; encrypt or decrypt data behind biometrics | biometric | JS and Rust; also Full support on macOS |
| Current position, continuous tracking, altitude, heading, speed | geolocation | JS API only |
| Vibration and tactile feedback on taps, success/warning/error | haptics | JS API only; may be weak/absent on cheap Android phones |
| Read tag IDs or NDEF messages, write URI/text records | nfc | JS and Rust (Rust write is low level) |

## Common setup pattern

```sh
npm run tauri add barcode-scanner
```

Other `tauri add` names: `biometric`, `geolocation`, `haptics`, `nfc` (also `yarn run tauri add`, `pnpm tauri add`, `deno task tauri add`, `bun tauri add`, `cargo tauri add`; the nfc page has no `deno task` line). All require Rust 1.94+.

Manual install and registration:

```sh
cargo add tauri-plugin-barcode-scanner --target 'cfg(any(target_os = "android", target_os = "ios"))'
```

```rust
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            #[cfg(mobile)]
            app.handle().plugin(tauri_plugin_barcode_scanner::init());
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

Capability for mobile (`src-tauri/capabilities/mobile.json`):

```json
{
  "$schema": "../gen/schemas/mobile-schema.json",
  "identifier": "mobile-capability",
  "windows": ["main"],
  "platforms": ["iOS", "android"],
  "permissions": ["barcode-scanner:allow-scan", "barcode-scanner:allow-cancel"]
}
```

iOS usage descriptions go in `src-tauri/Info.ios.plist` (see [examples/Info.ios.plist](examples/Info.ios.plist) for all four keys together).

## Plugin quick reference

### barcode-scanner

- Install: `cargo add tauri-plugin-barcode-scanner --target 'cfg(any(target_os = "android", target_os = "ios"))'`, `npm install @tauri-apps/plugin-barcode-scanner`, `tauri add barcode-scanner`.
- Register: `app.handle().plugin(tauri_plugin_barcode_scanner::init())` under `#[cfg(mobile)]`.
- iOS: `NSCameraUsageDescription` in `Info.ios.plist`.
- Default permission `barcode-scanner:default` = `allow-cancel`, `allow-check-permissions`, `allow-open-app-settings`, `allow-request-permissions`, `allow-scan`, `allow-vibrate`.
- API: `scan({ windowed, formats, cameraDirection })` returns `{ content, format, bounds }`; `cancel()`, `checkPermissions()`, `requestPermissions()`, `openAppSettings()` (when the user denied camera access).
- `scan()` resolves when a matching barcode is scanned and rejects if the scan is cancelled.
- `windowed: true` makes the webview transparent instead of opening a separate camera view - your UI must show the camera underneath via transparent elements (the JS reference describes it as showing the camera in a small window instead of the whole screen; default `false`). `cameraDirection`: `'back'` (default) or `'front'`; `formats` defaults to all supported formats.
- Format caveats: `Codabar` and `UPC_A` not on iOS; `GS1DataBar*` not on Android and need iOS 15.4+.

```javascript
import { scan, Format } from '@tauri-apps/plugin-barcode-scanner';
scan({ windowed: true, formats: [Format.QRCode] });
```

### biometric

- Platforms: Full support on Android, iOS and macOS; No support on Windows and Linux.
- Install: `cargo add tauri-plugin-biometric --target 'cfg(any(target_os = "android", target_os = "ios"))'`, `npm install @tauri-apps/plugin-biometric`, `tauri add biometric`.
- Register: `app.handle().plugin(tauri_plugin_biometric::init())` under `#[cfg(mobile)]`.
- Doc gap: the page lists macOS as Full support, but its only setup (the `cargo add --target` above and the `#[cfg(mobile)]` guard) leaves macOS out. The docs do not show a macOS setup.
- iOS: `NSFaceIDUsageDescription` in `Info.ios.plist`.
- Default permission `biometric:default` = `allow-authenticate`, `allow-status`. It does NOT include `biometric_cipher`: add `biometric:allow-biometric-cipher` explicitly to use `biometricCipher()`.
- JS: `checkStatus()` -> `{ isAvailable, biometryType, error, errorCode }` (`error`/`errorCode` only when `isAvailable` is `false`). `BiometryType`: `None`, `TouchID` (Apple Touch ID or Android fingerprint), `FaceID` (Apple Face ID or Android face), `Iris` (Android).
- `authenticate(reason, options?)` resolves to `void`. On failure it rejects with an error that has `message` and, when the platform gives one, `code` (e.g. `userCancel`).
- `AuthOptions`: `allowDeviceCredential` (device password or PIN) and `cancelTitle` on Android, iOS and macOS; `fallbackTitle` on iOS and macOS only; `title`, `subtitle`, `confirmationRequired`, `maxAttemps` (default `3`), `dataToEncrypt`, `dataToDecrypt` on Android only.
- `biometricCipher(reason, options?)` -> `Promise<{ data: string }>`: encrypts `dataToEncrypt` or decrypts `dataToDecrypt` after authentication. If the user changes the biometric settings, the key is lost, so use it only for data the user can get back by other means.
- Rust: `app_handle.biometric().status()` and `.authenticate(reason, AuthOptions { .. })` via `BiometricExt`.

```javascript
import { authenticate } from "@tauri-apps/plugin-biometric";
await authenticate('Open your wallet');
```

```javascript
import { biometricCipher } from "@tauri-apps/plugin-biometric";
// how to encrypt some data
const options = {
  dataToEncrypt: "...", // if not empty, will encrypt this data
};
const encryptedData = await biometricCipher('Open your wallet', options);
```

Doc mistake: the `biometricCipher()` example in [references/reference/javascript/biometric.md](references/reference/javascript/biometric.md) declares `const options` twice and passes the whole result (`{ data }`) as `dataToDecrypt`. Use a second variable name and `encryptedData.data` when you decrypt.

### geolocation

- Install: `cargo add tauri-plugin-geolocation --target 'cfg(any(target_os = "android", target_os = "ios"))'`, `npm install @tauri-apps/plugin-geolocation`, `tauri add geolocation`.
- Register: `app.handle().plugin(tauri_plugin_geolocation::init())` under `#[cfg(mobile)]`.
- iOS: `NSLocationWhenInUseUsageDescription` in `Info.plist`. Android: the plugin adds `ACCESS_COARSE_LOCATION` and `ACCESS_FINE_LOCATION` automatically; add `<uses-feature android:name="android.hardware.location.gps" android:required="true" />` if GPS is required (Play Store filtering).
- No default permission set is documented; grant `geolocation:allow-check-permissions`, `allow-request-permissions`, `allow-get-current-position`, `allow-watch-position` (and `allow-clear-watch`, `allow-clear-permissions` if used).
- Flow: `checkPermissions()` -> if `prompt`/`prompt-with-rationale` then `requestPermissions(['location'])` -> `getCurrentPosition()` / `watchPosition(options, cb)`. `watchPosition` resolves to a watcher id for `clearWatch(id)`; `cb(position, error)` gets `null` and an error message when a read fails.
- `checkPermissions()` and `requestPermissions()` reject if location services are disabled on the device. `requestPermissions(null)` requests all aliases.
- Permission aliases: `location` = coarse and fine location on Android, the standard location permission on iOS; `coarseLocation` = coarse location only on Android, same as `location` on iOS.
- `PositionOptions`: `enableHighAccuracy` (ignored on Android 12+ without fine location), `maximumAge` (default 0) and `timeout` (both ignored on iOS).

### haptics

- Install: `cargo add tauri-plugin-haptics --target 'cfg(any(target_os = "android", target_os = "ios"))'`, `npm install @tauri-apps/plugin-haptics`, `tauri add haptics`.
- Register: `app.handle().plugin(tauri_plugin_haptics::init())` under `#[cfg(mobile)]`.
- No default permission set is documented; grant `haptics:allow-vibrate`, `allow-impact-feedback`, `allow-notification-feedback`, `allow-selection-feedback`.
- API: `vibrate(duration)` (milliseconds), `impactFeedback(style)` with `ImpactFeedbackStyle` = `'light' | 'medium' | 'heavy' | 'soft' | 'rigid'`, `notificationFeedback(type)` with `NotificationFeedbackType` = `'success' | 'warning' | 'error'`, `selectionFeedback()`. Each returns `Promise<Result<null, never>>`.
- iOS maps to `UIImpactFeedbackGenerator` / `UINotificationFeedbackGenerator`. Android has no such system API, so each style or type plays a distinct vibration waveform. The calls have no effect on desktop platforms.
- Android has no vibration standard, so feedback may not work well on affordable phones.

### nfc

- Install: `cargo add tauri-plugin-nfc --target 'cfg(any(target_os = "android", target_os = "ios"))'`, `npm install @tauri-apps/plugin-nfc`, `tauri add nfc`.
- Register: `app.handle().plugin(tauri_plugin_nfc::init())` under `#[cfg(mobile)]`.
- iOS: deployment target 14.0+ (`IPHONEOS_DEPLOYMENT_TARGET = 14.0` in `gen/apple/<project>.xcodeproj/project.pbxproj`, default for projects created with CLI 2.8+), `NFCReaderUsageDescription` in `Info.ios.plist`, and the "Near Field Communication Tag Reading" capability (`com.apple.developer.nfc.readersession.formats` = `TAG` in the `.entitlements` file).
- Default permission `nfc:default` = `allow-is-available`, `allow-scan`. **Writing needs `nfc:allow-write`** explicitly.
- Always call `isAvailable()` first - not every device has NFC. It resolves to `false` on Android with no NFC adapter or NFC turned off, and on iOS when `NFCReaderUsageDescription` is missing from `Info.plist` or tag reading is unavailable.
- The JS APIs reject on desktop platforms.
- `scan({ type: 'ndef' | 'tag', mimeType, uri, techLists }, { keepSessionAlive, message, successMessage })`. Filters (`mimeType`, `uri`, `techLists`) work only on Android, and mime types must be lower case; always verify the scanned content.
- `write(records, { kind, message, successfulReadMessage, successMessage })` with `uriRecord(uri, id?)`, `textRecord(text, id?, language = 'en')`, `record(format, kind, id, payload)` (strings are encoded as UTF-8). Without a prior scan using `keepSessionAlive: true`, `write` scans first (`kind` is required on Android in that case). `message`, `successfulReadMessage` and `successMessage` texts are iOS only.
- Rust: `app.nfc().is_available()`, `.scan(ScanRequest { kind: ScanKind::Ndef { .. }, keep_session_alive })`, `.write(vec![NfcRecord { .. }])` via `NfcExt`.

```javascript
import { uriRecord, write } from '@tauri-apps/plugin-nfc';
await write([uriRecord('https://tauri.app')], { kind: { type: 'ndef' } });
```

## Gotchas

- Follow the documented setup: crate added only for the Android/iOS target and registration inside `#[cfg(mobile)]`, so desktop builds of the same app skip these plugins.
- barcode-scanner, biometric, geolocation and nfc require their iOS usage description keys in the iOS Info.plist (the barcode-scanner, biometric and nfc docs use `src-tauri/Info.ios.plist`); NFC additionally needs the entitlement and iOS 14+.
- biometric is the only plugin here with macOS support, but the documented setup still targets Android/iOS only.
- `biometric:default` does not grant `biometricCipher()`; add `biometric:allow-biometric-cipher`.
- Geolocation and haptics docs list no `:default` set - use the individual `allow-*` identifiers.
- NFC write is not in `nfc:default`.
- Barcode `windowed: true` needs a transparent UI to see the camera feed.

## Reference map

Plugin guides:

- [references/plugin/barcode-scanner.md](references/plugin/barcode-scanner.md) - setup, iOS camera usage description, `scan` usage, mobile capability, permission table.
- [references/plugin/biometric.md](references/plugin/biometric.md) - platform table (macOS Full support), setup with `init()`, Face ID usage description, status check and authenticate in JS and Rust, default permission and `biometric:allow-biometric-cipher`.
- [references/plugin/geolocation.md](references/plugin/geolocation.md) - setup, iOS plist, Android manifest/GPS feature, permission flow, watchPosition.
- [references/plugin/haptics.md](references/plugin/haptics.md) - setup, the four feedback APIs, permission table.
- [references/plugin/nfc.md](references/plugin/nfc.md) - iOS 14 target, plist, entitlements, availability, scanning with filters, writing in JS and Rust (489 lines; `grep -n '^##' references/plugin/nfc.md`).

JavaScript API references:

- [references/reference/javascript/barcode-scanner.md](references/reference/javascript/barcode-scanner.md) - `Format` enum with a description and platform caveats per symbology, `ScanOptions`, `Scanned`, `PermissionState`, `cancel`/`checkPermissions`/`openAppSettings`/`requestPermissions`/`scan` with examples (384 lines; `grep -n '^###' references/reference/javascript/barcode-scanner.md`; caveats: `grep -n 'Not supported' references/reference/javascript/barcode-scanner.md`).
- [references/reference/javascript/biometric.md](references/reference/javascript/biometric.md) - `BiometryType`, `AuthOptions` with per-platform notes, `Status` error codes, `authenticate`, `biometricCipher`, `checkStatus`.
- [references/reference/javascript/geolocation.md](references/reference/javascript/geolocation.md) - `Coordinates`, `Position`, `PositionOptions`, `PermissionStatus`, `PermissionType`, `checkPermissions`/`requestPermissions`/`getCurrentPosition`/`watchPosition`/`clearWatch` with examples.
- [references/reference/javascript/haptics.md](references/reference/javascript/haptics.md) - `ImpactFeedbackStyle` and `NotificationFeedbackType` type aliases, the four functions with iOS/Android behavior and examples.
- [references/reference/javascript/nfc.md](references/reference/javascript/nfc.md) - `NFCTypeNameFormat`, `TechKind`, `NFCRecord`, `ScanOptions`, `Tag`, `TagRecord`, `UriFilter`, `WriteOptions`, `ScanKind`, `RTD_TEXT`/`RTD_URI`, `isAvailable`, `record`/`textRecord`/`uriRecord`, `scan`, `write` with examples (629 lines; `grep -n '^###' references/reference/javascript/nfc.md`).

## Examples

- [examples/Info.ios.plist](examples/Info.ios.plist) - camera, Face ID, location and NFC usage descriptions in one `Info.ios.plist`.
- [examples/nfc.entitlements](examples/nfc.entitlements) - iOS NFC tag reading entitlement.
- [examples/mobile-capability.json](examples/mobile-capability.json) - mobile-only capability granting the geolocation and haptics permissions (add `barcode-scanner:allow-scan`, `biometric:default`, `nfc:default`, `nfc:allow-write` the same way).
- [examples/barcode-scanner.ts](examples/barcode-scanner.ts) - windowed QR code scan.
- [examples/biometric.ts](examples/biometric.ts) - check status then authenticate with options (`biometricCipher` snippet is in the biometric section above).
- [examples/biometric.rs](examples/biometric.rs) - Rust status check and authentication with `AuthOptions`.
- [examples/geolocation.ts](examples/geolocation.ts) - permission check/request, current position and watch.
- [examples/haptics.ts](examples/haptics.ts) - vibrate and the three feedback types.
- [examples/nfc.ts](examples/nfc.ts) - availability, NDEF scan, Android filters, writing URI and text records.
- [examples/nfc.rs](examples/nfc.rs) - Rust availability check, NDEF scan and low-level write.
