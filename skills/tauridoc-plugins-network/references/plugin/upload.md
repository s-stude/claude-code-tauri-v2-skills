# Upload

Source: https://v2.tauri.app/plugin/upload/

[GitHub](https://github.com/tauri-apps/plugins-workspace/tree/v2/plugins/upload)[npm](https://www.npmx.dev/package/@tauri-apps/plugin-upload)[crates.io](https://crates.io/crates/tauri-plugin-upload)

API Reference:[JavaScript API Reference](https://v2.tauri.app/reference/javascript/upload/)[](https://docs.rs/tauri-plugin-upload)

Upload files from disk to a remote server over HTTP. Download files from a remote HTTP server to disk.

## Supported Platforms

_This plugin requires a Rust version of at least **1.94**_

| Platform | Level | Notes |
| --- | --- | --- |
| windows | Full support |  |
| linux | Full support |  |
| macos | Full support |  |
| android | Full support |  |
| ios | Full support |  |

## Setup

**Automatic**

Use your project’s package manager to add the dependency:

**npm**

**yarn**

**pnpm**

**deno**

**bun**

**cargo**

**Manual**

```sh
npm run tauri add upload
```

**npm**

```sh
yarn run tauri add upload
```

**yarn**

```sh
pnpm tauri add upload
```

**pnpm**

```sh
deno task tauri add upload
```

**deno**

```sh
bun tauri add upload
```

**bun**

```sh
cargo tauri add upload
```

**cargo**

1.  Run the following command in the `src-tauri` folder to add the plugin to the project’s dependencies in `Cargo.toml`:
    
    ```sh
    cargo add tauri-plugin-upload
    ```
    
2.  Modify `lib.rs` to initialize the plugin:
    
    _src-tauri/src/lib.rs_
    
    ```rust
    #[cfg_attr(mobile, tauri::mobile_entry_point)]
    pub fn run() {
      tauri::Builder::default()
        .plugin(tauri_plugin_upload::init())
          .run(tauri::generate_context!())
          .expect("error while running tauri application");
    }
    ```
    
3.  Install the JavaScript Guest bindings using your preferred JavaScript package manager:
    
    **npm**
    
    **yarn**
    
    **pnpm**
    
    **deno**
    
    **bun**
    

**npm**

```sh
npm install @tauri-apps/plugin-upload
```

**yarn**

```sh
yarn add @tauri-apps/plugin-upload
```

**pnpm**

```sh
pnpm add @tauri-apps/plugin-upload
```

**deno**

```sh
deno add npm:@tauri-apps/plugin-upload
```

**bun**

```sh
bun add @tauri-apps/plugin-upload
```

## Usage

Once you’ve completed the registration and setup process for the plugin, you can access all of its APIs through the JavaScript guest bindings.

### Upload

`upload` sends the file as the raw request body (not `multipart/form-data`) and returns the response body as text:

```javascript
import { upload } from '@tauri-apps/plugin-upload';
// when using `"withGlobalTauri": true`, you may use
// const { upload } = window.__TAURI__.upload;


const response = await upload(
  'https://example.com/file-upload',
  '/path/to/my/file.txt',
  ({ progressTotal, total }) =>
    console.log(`Uploaded ${progressTotal} of ${total} bytes`), // a callback that will be called with the upload progress
  new Map([['Content-Type', 'text/plain']]) // optional headers to send with the request
);
```

It sends a `POST` request by default. To use `PUT` or `PATCH`, pass an `HttpMethod` as the fifth argument:

```javascript
import { upload, HttpMethod } from '@tauri-apps/plugin-upload';


await upload(
  'https://example.com/file-upload',
  '/path/to/my/file.txt',
  undefined, // no progress callback
  new Map([['Content-Type', 'text/plain']]),
  HttpMethod.Put
);
```

### Download

`download` saves the response body to the given file path:

```javascript
import { download } from '@tauri-apps/plugin-upload';
// when using `"withGlobalTauri": true`, you may use
// const { download } = window.__TAURI__.upload;


await download(
  'https://example.com/file-download-link',
  '/path/to/save/my/file.txt',
  ({ progressTotal, total }) =>
    console.log(`Downloaded ${progressTotal} of ${total} bytes`), // a callback that will be called with the download progress
  new Map([['Authorization', 'Bearer <token>']]) // optional headers to send with the request
);
```

It sends a `GET` request by default. If you pass a body as the fifth argument, it sends a `POST` request with that body instead:

```javascript
import { download } from '@tauri-apps/plugin-upload';


await download(
  'https://example.com/export',
  '/path/to/save/report.csv',
  undefined, // no progress callback
  new Map([['Content-Type', 'application/json']]),
  JSON.stringify({ format: 'csv' })
);
```

### Progress

The progress callback runs for each chunk and receives:

-   `progress`: bytes in the last chunk, not the running total
-   `progressTotal`: bytes transferred so far
-   `total`: total size in bytes. For downloads this comes from the `Content-Length` header and is `0` if the server doesn’t send it.
-   `transferSpeed`: approximate speed in bytes per second

### File paths

Relative paths are resolved against the app’s working directory, which is different in `tauri dev` and in a bundled app. Use absolute paths instead, for example with the [path API](https://v2.tauri.app/reference/javascript/api/namespacepath/):

```javascript
import { appDataDir, join } from '@tauri-apps/api/path';


const filePath = await join(await appDataDir(), 'file.txt');
```

When downloading, the parent directory must already exist, and any existing file at that path is overwritten. If the download fails, the partial file is not removed.

### Errors

Both functions reject if the file can’t be read or written, the request fails, or the server returns an error status.

## Permissions

By default all potentially dangerous plugin commands and scopes are blocked and cannot be accessed. You must modify the permissions in your `capabilities` configuration to enable these.

See the [Capabilities Overview](https://v2.tauri.app/security/capabilities/) for more information and the [step by step guide](https://v2.tauri.app/learn/security/using-plugin-permissions/) to use plugin permissions.

_src-tauri/capabilities/default.json_

```json
{
  "permissions": [
    ...,
    "upload:default",
  ]
}
```

## [Default Permission](https://v2.tauri.app/plugin/upload/#default-permission)

This permission set configures what kind of operations are available from the upload plugin.

#### [Granted Permissions](https://v2.tauri.app/plugin/upload/#granted-permissions)

All operations are enabled by default.

#### This default permission set includes the following:

-   `allow-upload`
-   `allow-download`

## Permission Table

| Identifier | Description |
| --- | --- |
| `upload:allow-download` | Enables the download command without any pre-configured scope. |
| `upload:deny-download` | Denies the download command without any pre-configured scope. |
| `upload:allow-upload` | Enables the upload command without any pre-configured scope. |
| `upload:deny-upload` | Denies the upload command without any pre-configured scope. |
