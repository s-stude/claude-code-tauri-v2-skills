# @tauri-apps/plugin-updater

Source: https://v2.tauri.app/reference/javascript/updater/

In-app updates for Tauri applications: check the configured endpoints for a new release, download it and install it.

## Classes

### Update

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L77](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L77)

An update announced by the update server, as returned by [`check`](https://v2.tauri.app/reference/javascript/updater/#check).

It holds a resource on the Rust side, so call [`Update.close`](https://v2.tauri.app/reference/javascript/updater/#close) when you are done with it without installing it.

#### Since

2.0.0

#### Extends

-   `Resource`

#### Indexable

```ts
[key: number]: () => Promise<void>
```

#### Constructors

##### Constructor

```ts
new Update(metadata): Update;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L121](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L121)

Creates an update from the metadata returned by the backend. You should not need to call this yourself, use [`check`](https://v2.tauri.app/reference/javascript/updater/#check) instead.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `metadata` | `UpdateMetadata` | The update information returned by the backend, including the resource identifier of the update. |

###### Returns

[`Update`](https://v2.tauri.app/reference/javascript/updater/#update)

###### Example

```typescript
import { check } from '@tauri-apps/plugin-updater';
// the update instance is created for you by `check`
const update = await check();
```

###### Overrides

```ts
Resource.constructor
```

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| ~`available`~ | `boolean` | Whether an update is available. **Deprecated** This is always true, check if the return value is `null` instead when using [`check`](https://v2.tauri.app/reference/javascript/updater/#check) | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L84](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L84) |
| `body?` | `string` | The release notes of the update, when the server provided them. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L100](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L100) |
| `currentVersion` | `string` | The version of the application that is currently running. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L88](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L88) |
| `date?` | `string` | The publish date of the update as an RFC 3339 string, when the server provided one. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L96](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L96) |
| `rawJson` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `unknown`\> | The raw update manifest returned by the server, useful when it contains additional fields that the updater itself does not handle. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L105](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L105) |
| `version` | `string` | The version announced by the update server. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L92](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L92) |

#### Accessors

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: undefined

###### Returns

`number`

###### Inherited from

```ts
Resource.rid
```

#### Methods

##### close()

```ts
close(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L262](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L262)

Releases the update resource and the downloaded bytes held by the backend.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { check } from '@tauri-apps/plugin-updater';


const update = await check();
if (update) {
  await update.close();
}
```

###### Overrides

```ts
Resource.close
```

##### download()

```ts
download(onEvent?, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L154](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L154)

Downloads the updater package. Call [`install`](https://v2.tauri.app/reference/javascript/updater/#install) later to install it.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `onEvent?` | (`progress`) => `void` | Callback invoked with a `Started` event when the first chunk is received, a `Progress` event for every downloaded chunk and a `Finished` event when the download completes. |
| `options?` | [`DownloadOptions`](https://v2.tauri.app/reference/javascript/updater/#downloadoptions) | The headers and the timeout to use for the download request. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { check } from '@tauri-apps/plugin-updater';


const update = await check();
if (update) {
  let downloaded = 0;
  await update.download((event) => {
    if (event.event === 'Progress') {
      downloaded += event.data.chunkLength;
      console.log(`downloaded ${downloaded} bytes`);
    }
  });
  await update.install();
}
```

##### downloadAndInstall()

```ts
downloadAndInstall(onEvent?, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L233](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L233)

Downloads the updater package and installs it

## Platform-specific:

-   **Windows:** This function exits the app after launching the updater installer successfully
-   **macOS / Linux:** You need to relaunch the app to run the newly install version

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `onEvent?` | (`progress`) => `void` | Callback invoked with a `Started` event when the first chunk is received, a `Progress` event for every downloaded chunk and a `Finished` event when the download completes. |
| `options?` | [`DownloadOptions`](https://v2.tauri.app/reference/javascript/updater/#downloadoptions) & `InstallOptions` | The headers and the timeout to use for the download request, and the installation options. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { check } from '@tauri-apps/plugin-updater';


const update = await check();
if (update) {
  await update.downloadAndInstall((event) => {
    console.log(event.event);
  });
}
```

##### install()

```ts
install(options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L195](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L195)

Install downloaded updater package. Must be called after [`download`](https://v2.tauri.app/reference/javascript/updater/#download).

## Platform-specific:

-   **Windows:** This function exits the app after launching the updater installer successfully
-   **macOS / Linux:** You need to relaunch the app to run the newly install version

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options?` | `InstallOptions` | Options for the installation, such as whether the Windows installer should restart the app afterwards. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { check } from '@tauri-apps/plugin-updater';


const update = await check();
if (update) {
  await update.download();
  await update.install();
}
```

## Interfaces

### CheckOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L15](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L15)

Options used when checking for updates

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `headers?` | `HeadersInit` | The headers to send along with the update check request. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L19](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L19) |
| `proxy?` | `string` | A proxy url to be used when checking and downloading updates. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L27](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L27) |
| `target?` | `string` | Target identifier for the running application. This is sent to the backend. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L31](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L31) |
| `timeout?` | `number` | Timeout in milliseconds | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L23](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L23) |

* * *

### DownloadOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L35](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L35)

Options used when downloading an update

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `headers?` | `HeadersInit` | The headers to send along with the update download request. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L39](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L39) |
| `timeout?` | `number` | Timeout in milliseconds | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L43](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L43) |

## Type Aliases

### DownloadEvent

```ts
type DownloadEvent =
  | {
  data: {
     contentLength?: number;
  };
  event: "Started";
}
  | {
  data: {
     chunkLength: number;
  };
  event: "Progress";
}
  | {
  event: "Finished";
};
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L64](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L64)

Updater download event

## Functions

### check()

```ts
function check(options?): Promise<Update | null>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L288](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/guest-js/index.ts#L288)

Checks the configured endpoints for an available update.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options?` | [`CheckOptions`](https://v2.tauri.app/reference/javascript/updater/#checkoptions) | The headers, timeout, proxy and target to use for the update check request. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Update`](https://v2.tauri.app/reference/javascript/updater/#update) | `null`\>

A promise resolving to the available [`Update`](https://v2.tauri.app/reference/javascript/updater/#update), or `null` when no update is available.

#### Example

```typescript
import { check } from '@tauri-apps/plugin-updater';


const update = await check();
if (update) {
  console.log(`update ${update.version} is available`);
  await update.downloadAndInstall();
}
```

#### Since

2.0.0
