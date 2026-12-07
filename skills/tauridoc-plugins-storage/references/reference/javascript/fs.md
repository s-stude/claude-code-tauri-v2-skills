# @tauri-apps/plugin-fs

Source: https://v2.tauri.app/reference/javascript/fs/

Access the file system.

## iOS security-scoped resources

On iOS, the `fs` plugin automatically manages access to security-scoped resources when a file URL is accessed. This is required for files outside the app’s sandbox (e.g., from file picker).

## Example

```typescript
import { open } from '@tauri-apps/plugin-fs';


const file = await open('file:///path/to/file.txt');
await file.close();
```

## Security

This module prevents path traversal, not allowing parent directory accessors to be used (i.e. “/usr/path/to/../file” or “../path/to/file” paths are not allowed). Paths accessed with this API must be either relative to one of the [base directories](https://v2.tauri.app/reference/javascript/fs/#basedirectory) or created with the [path API](https://v2.tauri.app/reference/javascript/api/namespacepath/).

The API has a scope configuration that forces you to restrict the paths that can be accessed using glob patterns.

The scope configuration is an array of glob patterns describing file/directory paths that are allowed. For instance, this scope configuration allows **all** enabled `fs` APIs to (only) access files in the _databases_ directory of the [\`$APPDATA\` directory](https://v2.tauri.app/reference/javascript/api/namespacepath/#appdatadir):

```json
{
  "permissions": [
    {
      "identifier": "fs:scope",
      "allow": [{ "path": "$APPDATA/databases/*" }]
    }
  ]
}
```

Scopes can also be applied to specific `fs` APIs by using the API’s identifier instead of `fs:scope`:

```json
{
  "permissions": [
    {
      "identifier": "fs:allow-exists",
      "allow": [{ "path": "$APPDATA/databases/*" }]
    }
  ]
}
```

Notice the use of the `$APPDATA` variable. The value is injected at runtime, resolving to the [app data directory](https://v2.tauri.app/reference/javascript/api/namespacepath/#appdatadir).

The available variables are: [`$APPCONFIG`](https://v2.tauri.app/reference/javascript/api/namespacepath/#appconfigdir), [`$APPDATA`](https://v2.tauri.app/reference/javascript/api/namespacepath/#appdatadir), [`$APPLOCALDATA`](https://v2.tauri.app/reference/javascript/api/namespacepath/#applocaldatadir), [`$APPCACHE`](https://v2.tauri.app/reference/javascript/api/namespacepath/#appcachedir), [`$APPLOG`](https://v2.tauri.app/reference/javascript/api/namespacepath/#applogdir), [`$AUDIO`](https://v2.tauri.app/reference/javascript/api/namespacepath/#audiodir), [`$CACHE`](https://v2.tauri.app/reference/javascript/api/namespacepath/#cachedir), [`$CONFIG`](https://v2.tauri.app/reference/javascript/api/namespacepath/#configdir), [`$DATA`](https://v2.tauri.app/reference/javascript/api/namespacepath/#datadir), [`$LOCALDATA`](https://v2.tauri.app/reference/javascript/api/namespacepath/#localdatadir), [`$DESKTOP`](https://v2.tauri.app/reference/javascript/api/namespacepath/#desktopdir), [`$DOCUMENT`](https://v2.tauri.app/reference/javascript/api/namespacepath/#documentdir), [`$DOWNLOAD`](https://v2.tauri.app/reference/javascript/api/namespacepath/#downloaddir), [`$EXE`](https://v2.tauri.app/reference/javascript/api/namespacepath/#executabledir), [`$FONT`](https://v2.tauri.app/reference/javascript/api/namespacepath/#fontdir), [`$HOME`](https://v2.tauri.app/reference/javascript/api/namespacepath/#homedir), [`$PICTURE`](https://v2.tauri.app/reference/javascript/api/namespacepath/#picturedir), [`$PUBLIC`](https://v2.tauri.app/reference/javascript/api/namespacepath/#publicdir), [`$RUNTIME`](https://v2.tauri.app/reference/javascript/api/namespacepath/#runtimedir), [`$TEMPLATE`](https://v2.tauri.app/reference/javascript/api/namespacepath/#templatedir), [`$VIDEO`](https://v2.tauri.app/reference/javascript/api/namespacepath/#videodir), [`$RESOURCE`](https://v2.tauri.app/reference/javascript/api/namespacepath/#resourcedir), [`$TEMP`](https://v2.tauri.app/reference/javascript/api/namespacepath/#tempdir).

Trying to execute any API with a URL not configured on the scope results in a promise rejection due to denied access.

## Enumerations

### BaseDirectory

**Source**: undefined

#### Since

2.0.0

#### Enumeration Members

##### AppCache

```ts
AppCache: 16;
```

**Source**: undefined

###### See

appCacheDir for more information.

##### AppConfig

```ts
AppConfig: 13;
```

**Source**: undefined

###### See

appConfigDir for more information.

##### AppData

```ts
AppData: 14;
```

**Source**: undefined

###### See

appDataDir for more information.

##### AppLocalData

```ts
AppLocalData: 15;
```

**Source**: undefined

###### See

appLocalDataDir for more information.

##### AppLog

```ts
AppLog: 17;
```

**Source**: undefined

###### See

appLogDir for more information.

##### Audio

```ts
Audio: 1;
```

**Source**: undefined

###### See

audioDir for more information.

##### Cache

```ts
Cache: 2;
```

**Source**: undefined

###### See

cacheDir for more information.

##### Config

```ts
Config: 3;
```

**Source**: undefined

###### See

configDir for more information.

##### Data

```ts
Data: 4;
```

**Source**: undefined

###### See

dataDir for more information.

##### Desktop

```ts
Desktop: 18;
```

**Source**: undefined

###### See

desktopDir for more information.

Platform-specific

-   **Android:** Unsupported, this variant does not exist on Android.

##### Document

```ts
Document: 6;
```

**Source**: undefined

###### See

documentDir for more information.

##### Download

```ts
Download: 7;
```

**Source**: undefined

###### See

downloadDir for more information.

##### Executable

```ts
Executable: 19;
```

**Source**: undefined

###### See

executableDir for more information.

Platform-specific

-   **Android:** Unsupported, this variant does not exist on Android.

##### Font

```ts
Font: 20;
```

**Source**: undefined

###### See

fontDir for more information.

Platform-specific

-   **Android:** Unsupported, this variant does not exist on Android.

##### Home

```ts
Home: 21;
```

**Source**: undefined

###### See

homeDir for more information.

##### LocalData

```ts
LocalData: 5;
```

**Source**: undefined

###### See

localDataDir for more information.

##### Picture

```ts
Picture: 8;
```

**Source**: undefined

###### See

pictureDir for more information.

##### Public

```ts
Public: 9;
```

**Source**: undefined

###### See

publicDir for more information.

##### Resource

```ts
Resource: 11;
```

**Source**: undefined

###### See

resourceDir for more information.

##### Runtime

```ts
Runtime: 22;
```

**Source**: undefined

###### See

runtimeDir for more information.

Platform-specific

-   **Android:** Unsupported, this variant does not exist on Android.

##### Temp

```ts
Temp: 12;
```

**Source**: undefined

###### See

tempDir for more information.

##### Template

```ts
Template: 23;
```

**Source**: undefined

###### See

templateDir for more information.

Platform-specific

-   **Android:** Unsupported, this variant does not exist on Android.

##### Video

```ts
Video: 10;
```

**Source**: undefined

###### See

videoDir for more information.

Platform-specific

-   **Android:** Resolves to the app-specific Movies directory since 2.12.0, see videoDir.

* * *

### SeekMode

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L94](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L94)

Defines how the offset given to [`FileHandle.seek`](https://v2.tauri.app/reference/javascript/fs/#seek) is interpreted.

#### Enumeration Members

##### Current

```ts
Current: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L98](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L98)

The offset is relative to the current cursor position.

##### End

```ts
End: 2;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L100](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L100)

The offset is relative to the end of the file.

##### Start

```ts
Start: 0;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L96](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L96)

The offset is relative to the start of the file.

## Classes

### FileHandle

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L301](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L301)

The Tauri abstraction for reading and writing files.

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
new FileHandle(rid): FileHandle;
```

**Source**: undefined

###### Parameters

| Parameter | Type |
| --- | --- |
| `rid` | `number` |

###### Returns

[`FileHandle`](https://v2.tauri.app/reference/javascript/fs/#filehandle)

###### Inherited from

```ts
Resource.constructor
```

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

**Source**: undefined

Destroys and cleans up this resource from memory. **You should not call any method on this object anymore and should drop any reference to it.**

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Remarks

Uses the `core:resources:allow-close` permission, which is part of the `core:resources:default` permission set enabled by default.

###### Inherited from

```ts
Resource.close
```

##### read()

```ts
read(buffer): Promise<number | null>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L335](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L335)

Reads up to `p.byteLength` bytes into `p`. It resolves to the number of bytes read (`0` < `n` <= `p.byteLength`) and rejects if any error encountered. Even if `read()` resolves to `n` < `p.byteLength`, it may use all of `p` as scratch space during the call. If some data is available but not `p.byteLength` bytes, `read()` conventionally resolves to what is available instead of waiting for more.

When `read()` encounters end-of-file condition, it resolves to EOF (`null`).

When `read()` encounters an error, it rejects with an error.

Callers should always process the `n` > `0` bytes returned before considering the EOF (`null`). Doing so correctly handles I/O errors that happen after reading some bytes and also both of the allowed EOF behaviors.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `buffer` | [`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array) | The buffer the file contents are read into. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`number` | `null`\>

A promise resolving to the number of bytes read, or `null` when the end of the file was reached.

###### Example

```typescript
import { open, BaseDirectory } from "@tauri-apps/plugin-fs"
// if "$APPCONFIG/foo/bar.txt" contains the text "hello world":
const file = await open("foo/bar.txt", { baseDir: BaseDirectory.AppConfig });
const buf = new Uint8Array(100);
const numberOfBytesRead = await file.read(buf); // 11 bytes
const text = new TextDecoder().decode(buf);  // "hello world"
await file.close();
```

###### Since

2.0.0

##### seek()

```ts
seek(offset, whence): Promise<number>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L393](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L393)

Seek sets the offset for the next `read()` or `write()` to offset, interpreted according to `whence`: `Start` means relative to the start of the file, `Current` means relative to the current offset, and `End` means relative to the end. Seek resolves to the new offset relative to the start of the file.

Seeking to an offset before the start of the file is an error. Seeking to any positive offset is legal, but the behavior of subsequent I/O operations on the underlying object is implementation-dependent. It returns the number of cursor position.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `offset` | `number` | The number of bytes the cursor is moved by. |
| `whence` | [`SeekMode`](https://v2.tauri.app/reference/javascript/fs/#seekmode) | Defines the position the `offset` is relative to. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`number`\>

A promise resolving to the new cursor position, relative to the start of the file.

###### Example

```typescript
import { open, SeekMode, BaseDirectory } from '@tauri-apps/plugin-fs';


// Given hello.txt pointing to file with "Hello world", which is 11 bytes long:
const file = await open('hello.txt', { read: true, write: true, truncate: true, create: true, baseDir: BaseDirectory.AppLocalData });
await file.write(new TextEncoder().encode("Hello world"));


// Seek 6 bytes from the start of the file
console.log(await file.seek(6, SeekMode.Start)); // "6"
// Seek 2 more bytes from the current position
console.log(await file.seek(2, SeekMode.Current)); // "8"
// Seek backwards 2 bytes from the end of the file
console.log(await file.seek(-2, SeekMode.End)); // "9" (e.g. 11-2)


await file.close();
```

###### Since

2.0.0

##### stat()

```ts
stat(): Promise<FileInfo>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L416](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L416)

Returns a [`FileInfo`](https://v2.tauri.app/reference/javascript/fs/#fileinfo) for this file.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`FileInfo`](https://v2.tauri.app/reference/javascript/fs/#fileinfo)\>

A promise resolving to the metadata of this file.

###### Example

```typescript
import { open, BaseDirectory } from '@tauri-apps/plugin-fs';
const file = await open("file.txt", { read: true, baseDir: BaseDirectory.AppLocalData });
const fileInfo = await file.stat();
console.log(fileInfo.isFile); // true
await file.close();
```

###### Since

2.0.0

##### truncate()

```ts
truncate(len?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L449](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L449)

Truncates or extends this file, to reach the specified `len`. If `len` is not specified then the entire file contents are truncated.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `len?` | `number` | The length the file is truncated or extended to, in bytes. When not provided the entire file contents are truncated. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { open, BaseDirectory } from '@tauri-apps/plugin-fs';


// truncate the entire file
const file = await open("my_file.txt", { read: true, write: true, create: true, baseDir: BaseDirectory.AppLocalData });
await file.truncate();


// truncate part of the file
const file = await open("my_file.txt", { read: true, write: true, create: true, baseDir: BaseDirectory.AppLocalData });
await file.write(new TextEncoder().encode("Hello World"));
await file.truncate(7);
const data = new Uint8Array(32);
await file.read(data);
console.log(new TextDecoder().decode(data)); // Hello W
await file.close();
```

###### Since

2.0.0

##### write()

```ts
write(data): Promise<number>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L478](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L478)

Writes `data.byteLength` bytes from `data` to the underlying data stream. It resolves to the number of bytes written from `data` (`0` <= `n` <= `data.byteLength`) or reject with the error encountered that caused the write to stop early. `write()` must reject with a non-null error if would resolve to `n` < `data.byteLength`. `write()` must not modify the slice data, even temporarily.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | [`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array) | The bytes written to the file. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`number`\>

A promise resolving to the number of bytes written.

###### Example

```typescript
import { open, BaseDirectory } from '@tauri-apps/plugin-fs';
const encoder = new TextEncoder();
const data = encoder.encode("Hello world");
const file = await open("bar.txt", { write: true, baseDir: BaseDirectory.AppLocalData });
const bytesWritten = await file.write(data); // 11
await file.close();
```

###### Since

2.0.0

## Interfaces

### CopyFileOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L624](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L624)

Options for the `copyFile` function, defining the base directory of each path.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `fromPathBaseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `fromPath`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L626](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L626) |
| `toPathBaseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `toPath`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L628](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L628) |

* * *

### CreateOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L491](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L491)

Options for the `create` function, which creates or truncates a file.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L493](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L493) |

* * *

### DebouncedWatchOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1311](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1311)

Options for the `watch` function, which reports file system changes after a debounce delay.

#### Since

2.0.0

#### Extends

-   [`WatchOptions`](https://v2.tauri.app/reference/javascript/fs/#watchoptions)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| --- | --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | [`WatchOptions`](https://v2.tauri.app/reference/javascript/fs/#watchoptions).[`baseDir`](https://v2.tauri.app/reference/javascript/fs/#basedir-11) | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1303](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1303) |
| `delayMs?` | `number` | The debounce delay in milliseconds. Changes that happen within this window are grouped and reported together. Defaults to `2000`. | \- | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1316](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1316) |
| `recursive?` | `boolean` | Watch a directory recursively | [`WatchOptions`](https://v2.tauri.app/reference/javascript/fs/#watchoptions).[`recursive`](https://v2.tauri.app/reference/javascript/fs/#recursive-3) | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1301](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1301) |

* * *

### DirEntry

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L722](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L722)

A disk entry which is either a file, a directory or a symlink.

This is the result of the [`readDir`](https://v2.tauri.app/reference/javascript/fs/#readdir).

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `isDirectory` | `boolean` | Specifies whether this entry is a directory or not. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L726](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L726) |
| `isFile` | `boolean` | Specifies whether this entry is a file or not. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L728](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L728) |
| `isSymlink` | `boolean` | Specifies whether this entry is a symlink or not. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L730](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L730) |
| `name` | `string` | The name of the entry (file name with extension or directory name). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L724](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L724) |

* * *

### ExistsOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1261](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1261)

Options for the `exists` function, which checks whether a path exists.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1263](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1263) |

* * *

### FileInfo

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L108](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L108)

A FileInfo describes a file and is returned by `stat`, `lstat` or `fstat`.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `atime` | \| [`Date`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date) \| `null` | The last access time of the file. This corresponds to the `atime` field from `stat` on Unix and `ftLastAccessTime` on Windows. This may not be available on all platforms. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L139](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L139) |
| `birthtime` | \| [`Date`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date) \| `null` | The creation time of the file. This corresponds to the `birthtime` field from `stat` on Mac/BSD and `ftCreationTime` on Windows. This may not be available on all platforms. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L145](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L145) |
| `blksize` | `number` \| `null` | Blocksize for filesystem I/O. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L222](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L222) |
| `blocks` | `number` \| `null` | Number of blocks allocated to the file, in 512-byte units. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L230](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L230) |
| `dev` | `number` \| `null` | ID of the device containing the file. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L165](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L165) |
| `fileAttributes` | `number` \| `null` | This field contains the file system attribute information for a file or directory. For possible values and their descriptions, see [File Attribute Constants](https://docs.microsoft.com/en-us/windows/win32/fileio/file-attribute-constants) in the Windows Dev Center Platform-specific - **macOS / Linux / Android / iOS:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L157](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L157) |
| `gid` | `number` \| `null` | Group ID of the owner of this file. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L206](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L206) |
| `ino` | `number` \| `null` | Inode number. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L173](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L173) |
| `isDirectory` | `boolean` | True if this is info for a regular directory. Mutually exclusive to `FileInfo.isFile` and `FileInfo.isSymlink`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L118](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L118) |
| `isFile` | `boolean` | True if this is info for a regular file. Mutually exclusive to `FileInfo.isDirectory` and `FileInfo.isSymlink`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L113](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L113) |
| `isSymlink` | `boolean` | True if this is info for a symlink. Mutually exclusive to `FileInfo.isFile` and `FileInfo.isDirectory`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L123](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L123) |
| `mode` | `number` \| `null` | The underlying raw `st_mode` bits that contain the standard Unix permissions for this file/directory. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L182](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L182) |
| `mtime` | \| [`Date`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date) \| `null` | The last modification time of the file. This corresponds to the `mtime` field from `stat` on Linux/Mac OS and `ftLastWriteTime` on Windows. This may not be available on all platforms. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L133](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L133) |
| `nlink` | `number` \| `null` | Number of hard links pointing to this file. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L190](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L190) |
| `rdev` | `number` \| `null` | Device ID of this file. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L214](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L214) |
| `readonly` | `boolean` | Whether this is a readonly (unwritable) file. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L147](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L147) |
| `size` | `number` | The size of the file, in bytes. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L127](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L127) |
| `uid` | `number` \| `null` | User ID of the owner of this file. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L198](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L198) |

* * *

### MkdirOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L668](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L668)

Options for the `mkdir` function, which creates a directory.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L676](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L676) |
| `mode?` | `number` | Permissions to use when creating the directory (defaults to `0o777`, before the process’s umask). Ignored on Windows. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L670](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L670) |
| `recursive?` | `boolean` | Defaults to `false`. If set to `true`, means that any intermediate directories will also be created (as with the shell command `mkdir -p`). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L674](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L674) |

* * *

### OpenOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L534](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L534)

Options for the `open` function, defining how the file is opened and which operations are allowed on it.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `append?` | `boolean` | Sets the option for the append mode. This option, when `true`, means that writes will append to a file instead of overwriting previous contents. Note that setting `{ write: true, append: true }` has the same effect as setting only `{ append: true }`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L553](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L553) |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L581](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L581) |
| `create?` | `boolean` | Sets the option to allow creating a new file, if one doesn’t already exist at the specified path. Requires write or append access to be used. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L566](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L566) |
| `createNew?` | `boolean` | Defaults to `false`. If set to `true`, no file, directory, or symlink is allowed to exist at the target location. Requires write or append access to be used. When createNew is set to `true`, create and truncate are ignored. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L573](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L573) |
| `mode?` | `number` | Permissions to use if creating the file (defaults to `0o666`, before the process’s umask). Ignored on Windows. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L579](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L579) |
| `read?` | `boolean` | Sets the option for read access. This option, when `true`, means that the file should be read-able if opened. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L539](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L539) |
| `truncate?` | `boolean` | Sets the option for truncating a previous file. If a file is successfully opened with this option set it will truncate the file to `0` size if it already exists. The file must be opened with write access for truncate to work. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L560](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L560) |
| `write?` | `boolean` | Sets the option for write access. This option, when `true`, means that the file should be write-able if opened. If the file already exists, any write calls on it will overwrite its contents, by default without truncating it. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L546](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L546) |

* * *

### ReadDirOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L710](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L710)

Options for the `readDir` function, which lists the entries of a directory.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L712](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L712) |

* * *

### ReadFileOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L777](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L777)

Options for the functions that read a file, such as `readFile` and `readTextFile`.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L779](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L779) |
| `encoding?` | `string` | Text encoding to use when reading a text file. Defaults to ‘utf-8’. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L781](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L781) |

* * *

### RemoveOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L948](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L948)

Options for the `remove` function, which deletes a file or a directory.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L952](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L952) |
| `recursive?` | `boolean` | Defaults to `false`. If set to `true`, path will be removed even if it’s a non-empty directory. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L950](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L950) |

* * *

### RenameOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L988](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L988)

Options for the `rename` function, defining the base directory of each path.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `newPathBaseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `newPath`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L992](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L992) |
| `oldPathBaseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `oldPath`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L990](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L990) |

* * *

### SizeOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1521](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1521)

Options for the `size` function.

#### Since

2.6.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1523](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1523) |

* * *

### StatOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1037](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1037)

Options for the `stat` and `lstat` functions, which read the metadata of a path.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1039](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1039) |

* * *

### TruncateOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1104](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1104)

Options for the `truncate` function, which truncates or extends a file.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1106](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1106) |

* * *

### WatchEvent

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1324](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1324)

A file system change reported to the callback of `watch` or `watchImmediate`.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `attrs` | `unknown` | Additional attributes reported by the underlying file system watcher. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1330](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1330) |
| `paths` | `string`\[\] | The paths affected by the change. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1328](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1328) |
| `type` | [`WatchEventKind`](https://v2.tauri.app/reference/javascript/fs/#watcheventkind) | The kind of change that was detected. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1326](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1326) |

* * *

### WatchOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1299](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1299)

Options for the `watchImmediate` function, which reports file system changes as they happen.

#### Since

2.0.0

#### Extended by

-   [`DebouncedWatchOptions`](https://v2.tauri.app/reference/javascript/fs/#debouncedwatchoptions)

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1303](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1303) |
| `recursive?` | `boolean` | Watch a directory recursively | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1301](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1301) |

* * *

### WriteFileOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1153](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1153)

Options for the `writeFile` and `writeTextFile` functions, defining how the file is opened before writing to it.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `append?` | `boolean` | Defaults to `false`. If set to `true`, will append to a file instead of overwriting previous contents. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1155](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1155) |
| `baseDir?` | [`BaseDirectory`](https://v2.tauri.app/reference/javascript/fs/#basedirectory) | Base directory for `path` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1163](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1163) |
| `create?` | `boolean` | Sets the option to allow creating a new file, if one doesn’t already exist at the specified path (defaults to `true`). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1157](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1157) |
| `createNew?` | `boolean` | Sets the option to create a new file, failing if it already exists. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1159](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1159) |
| `mode?` | `number` | File permissions. Ignored on Windows. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1161](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1161) |

## Type Aliases

### UnwatchFn

```ts
type UnwatchFn = () => void;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1407](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1407)

Stops watching the paths it was created for. Returned by `watch` and `watchImmediate`.

#### Returns

`void`

#### Since

2.0.0

* * *

### WatchEventKind

```ts
type WatchEventKind =
  | "any"
  | {
  access: WatchEventKindAccess;
}
  | {
  create: WatchEventKindCreate;
}
  | {
  modify: WatchEventKindModify;
}
  | {
  remove: WatchEventKindRemove;
}
  | "other";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1338](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1338)

The kind of file system change described by a `WatchEvent`.

#### Since

2.0.0

* * *

### WatchEventKindAccess

```ts
type WatchEventKindAccess =
  | {
  kind: "any";
}
  | {
  kind: "close";
  mode: "any" | "execute" | "read" | "write" | "other";
}
  | {
  kind: "open";
  mode: "any" | "execute" | "read" | "write" | "other";
}
  | {
  kind: "other";
};
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1351](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1351)

Describes how a file or directory was accessed.

#### Since

2.0.0

* * *

### WatchEventKindCreate

```ts
type WatchEventKindCreate =
  | {
  kind: "any";
}
  | {
  kind: "file";
}
  | {
  kind: "folder";
}
  | {
  kind: "other";
};
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1362](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1362)

Describes which kind of entry was created.

#### Since

2.0.0

* * *

### WatchEventKindModify

```ts
type WatchEventKindModify =
  | {
  kind: "any";
}
  | {
  kind: "data";
  mode: "any" | "size" | "content" | "other";
}
  | {
  kind: "metadata";
  mode:   | "any"
     | "access-time"
     | "write-time"
     | "permissions"
     | "ownership"
     | "extended"
     | "other";
}
  | {
  kind: "rename";
  mode: "any" | "to" | "from" | "both" | "other";
}
  | {
  kind: "other";
};
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1373](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1373)

Describes what was modified on a file or directory.

#### Since

2.0.0

* * *

### WatchEventKindRemove

```ts
type WatchEventKindRemove =
  | {
  kind: "any";
}
  | {
  kind: "file";
}
  | {
  kind: "folder";
}
  | {
  kind: "other";
};
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1395](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1395)

Describes which kind of entry was removed.

#### Since

2.0.0

## Functions

### copyFile()

```ts
function copyFile(
   fromPath,
   toPath,
   options?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L644](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L644)

Copies the contents and permissions of one file to another specified path, by default creating a new file if needed, else overwriting.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `fromPath` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to copy from. |
| `toPath` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to copy to. |
| `options?` | [`CopyFileOptions`](https://v2.tauri.app/reference/javascript/fs/#copyfileoptions) | Options defining the base directory of each path. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { copyFile, BaseDirectory } from '@tauri-apps/plugin-fs';
await copyFile('app.conf', 'app.conf.bk', { fromPathBaseDir: BaseDirectory.AppConfig, toPathBaseDir: BaseDirectory.AppConfig });
```

#### Since

2.0.0

* * *

### create()

```ts
function create(path, options?): Promise<FileHandle>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L513](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L513)

Creates a file if none exists or truncates an existing file and resolves to an instance of [`FileHandle`](https://v2.tauri.app/reference/javascript/fs/#filehandle).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file, relative to `options.baseDir` when it is provided. |
| `options?` | [`CreateOptions`](https://v2.tauri.app/reference/javascript/fs/#createoptions) | Options defining the base directory of `path`. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`FileHandle`](https://v2.tauri.app/reference/javascript/fs/#filehandle)\>

A promise resolving to the handle of the created file.

#### Example

```typescript
import { create, BaseDirectory } from "@tauri-apps/plugin-fs"
const file = await create("foo/bar.txt", { baseDir: BaseDirectory.AppConfig });
await file.write(new TextEncoder().encode("Hello world"));
await file.close();
```

#### Since

2.0.0

* * *

### exists()

```ts
function exists(path, options?): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1280](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1280)

Check if a path exists.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path to check. |
| `options?` | [`ExistsOptions`](https://v2.tauri.app/reference/javascript/fs/#existsoptions) | Options defining the base directory of `path`. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

A promise resolving to `true` when the path exists, `false` otherwise.

#### Example

```typescript
import { exists, BaseDirectory } from '@tauri-apps/plugin-fs';
// Check if the `$APPDATA/avatar.png` file exists
await exists('avatar.png', { baseDir: BaseDirectory.AppData });
```

#### Since

2.0.0

* * *

### lstat()

```ts
function lstat(path, options?): Promise<FileInfo>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1087](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1087)

Resolves to a [`FileInfo`](https://v2.tauri.app/reference/javascript/fs/#fileinfo) for the specified `path`. If `path` is a symlink, information for the symlink will be returned instead of what it points to.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file, directory or symlink to inspect. |
| `options?` | [`StatOptions`](https://v2.tauri.app/reference/javascript/fs/#statoptions) | Options defining the base directory of `path`. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`FileInfo`](https://v2.tauri.app/reference/javascript/fs/#fileinfo)\>

A promise resolving to the metadata of the path itself.

#### Example

```typescript
import { lstat, BaseDirectory } from '@tauri-apps/plugin-fs';
const fileInfo = await lstat("hello.txt", { baseDir: BaseDirectory.AppLocalData });
console.log(fileInfo.isFile); // true
```

#### Since

2.0.0

* * *

### mkdir()

```ts
function mkdir(path, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L691](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L691)

Creates a new directory with the specified path.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the directory to create. |
| `options?` | [`MkdirOptions`](https://v2.tauri.app/reference/javascript/fs/#mkdiroptions) | Options defining the base directory of `path`, the directory permissions and whether intermediate directories are created. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { mkdir, BaseDirectory } from '@tauri-apps/plugin-fs';
await mkdir('users', { baseDir: BaseDirectory.AppLocalData });
```

#### Since

2.0.0

* * *

### open()

```ts
function open(path, options?): Promise<FileHandle>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L603](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L603)

Open a file and resolve to an instance of [`FileHandle`](https://v2.tauri.app/reference/javascript/fs/#filehandle). The file does not need to previously exist if using the `create` or `createNew` open options. It is the callers responsibility to close the file when finished with it.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file, relative to `options.baseDir` when it is provided. |
| `options?` | [`OpenOptions`](https://v2.tauri.app/reference/javascript/fs/#openoptions) | Options defining the base directory of `path` and how the file is opened. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`FileHandle`](https://v2.tauri.app/reference/javascript/fs/#filehandle)\>

A promise resolving to the handle of the open file.

#### Example

```typescript
import { open, BaseDirectory } from "@tauri-apps/plugin-fs"
const file = await open("foo/bar.txt", { read: true, write: true, baseDir: BaseDirectory.AppLocalData });
// Do work with file
await file.close();
```

#### Since

2.0.0

* * *

### readDir()

```ts
function readDir(path, options?): Promise<DirEntry[]>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L758](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L758)

Reads the directory given by path and returns an array of `DirEntry`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the directory to read. |
| `options?` | [`ReadDirOptions`](https://v2.tauri.app/reference/javascript/fs/#readdiroptions) | Options defining the base directory of `path`. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`DirEntry`](https://v2.tauri.app/reference/javascript/fs/#direntry)\[\]>

A promise resolving to the list of entries in the directory.

#### Example

```typescript
import { readDir, BaseDirectory } from '@tauri-apps/plugin-fs';
import { join } from '@tauri-apps/api/path';
const dir = 'users';
const entries = await readDir(dir, { baseDir: BaseDirectory.AppLocalData });
await processEntriesRecursively(dir, entries);
async function processEntriesRecursively(parent, entries) {
  for (const entry of entries) {
    console.log(`Entry: ${entry.name}`);
    if (entry.isDirectory) {
      const entryPath = await join(parent, entry.name);
      await processEntriesRecursively(entryPath, await readDir(entryPath, { baseDir: BaseDirectory.AppLocalData }));
    }
  }
}
```

#### Since

2.0.0

* * *

### readFile()

```ts
function readFile(path, options?): Promise<Uint8Array<ArrayBuffer>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L798](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L798)

Reads and resolves to the entire contents of a file as an array of bytes. TextDecoder can be used to transform the bytes to string if required.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to read. |
| `options?` | [`ReadFileOptions`](https://v2.tauri.app/reference/javascript/fs/#readfileoptions) | Options defining the base directory of `path`. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<[`ArrayBuffer`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer)\>>

A promise resolving to the contents of the file as bytes.

#### Example

```typescript
import { readFile, BaseDirectory } from '@tauri-apps/plugin-fs';
const contents = await readFile('avatar.png', { baseDir: BaseDirectory.Resource });
```

#### Since

2.0.0

* * *

### readTextFile()

```ts
function readTextFile(path, options?): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L827](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L827)

Reads and returns the entire contents of a file as a string using the specified encoding (default: UTF-8).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to read. |
| `options?` | [`ReadFileOptions`](https://v2.tauri.app/reference/javascript/fs/#readfileoptions) | Options defining the base directory of `path` and the text encoding. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

A promise resolving to the contents of the file as a string.

#### Example

```typescript
import { readTextFile, BaseDirectory } from '@tauri-apps/plugin-fs';
const contents = await readTextFile('app.conf', { baseDir: BaseDirectory.AppConfig });
```

#### Since

2.0.0

* * *

### readTextFileLines()

```ts
function readTextFileLines(path, options?): Promise<AsyncIterableIterator<string, any, any>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L863](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L863)

Returns an async `AsyncIterableIterator` over the lines of a file, decoded using the specified encoding (default: UTF-8).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to read. |
| `options?` | [`ReadFileOptions`](https://v2.tauri.app/reference/javascript/fs/#readfileoptions) | Options defining the base directory of `path` and the text encoding. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`AsyncIterableIterator`<`string`, `any`, `any`\>>

A promise resolving to an iterator over the lines of the file.

#### Example

```typescript
import { readTextFileLines, BaseDirectory } from '@tauri-apps/plugin-fs';
const lines = await readTextFileLines('app.conf', { baseDir: BaseDirectory.AppConfig });
for await (const line of lines) {
  console.log(line);
}
```

You could also call `AsyncIterableIterator.next` to advance the iterator so you can lazily read the next line whenever you want.

#### Since

2.0.0

* * *

### remove()

```ts
function remove(path, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L969](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L969)

Removes the named file or directory. If the directory is not empty and the `recursive` option isn’t set to true, the promise will be rejected.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file or directory to remove. |
| `options?` | [`RemoveOptions`](https://v2.tauri.app/reference/javascript/fs/#removeoptions) | Options defining the base directory of `path` and whether directories are removed recursively. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { remove, BaseDirectory } from '@tauri-apps/plugin-fs';
await remove('users/file.txt', { baseDir: BaseDirectory.AppLocalData });
await remove('users', { baseDir: BaseDirectory.AppLocalData });
```

#### Since

2.0.0

* * *

### rename()

```ts
function rename(
   oldPath,
   newPath,
   options?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1013](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1013)

Renames (moves) oldpath to newpath. Paths may be files or directories. If newpath already exists and is not a directory, rename() replaces it. OS-specific restrictions may apply when oldpath and newpath are in different directories.

On Unix, this operation does not follow symlinks at either path.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `oldPath` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file or directory to rename. |
| `newPath` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path the file or directory is renamed to. |
| `options?` | [`RenameOptions`](https://v2.tauri.app/reference/javascript/fs/#renameoptions) | Options defining the base directory of each path. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { rename, BaseDirectory } from '@tauri-apps/plugin-fs';
await rename('avatar.png', 'deleted.png', { oldPathBaseDir: BaseDirectory.AppData, newPathBaseDir: BaseDirectory.AppLocalData });
```

#### Since

2.0.0

* * *

### size()

```ts
function size(path, options?): Promise<number>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1544](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1544)

Get the size of a file or directory. For files, the `stat` functions can be used as well.

If `path` is a directory, this function will recursively iterate over every file and every directory inside of `path` and therefore will be very time consuming if used on larger directories.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file or directory to measure. |
| `options?` | [`SizeOptions`](https://v2.tauri.app/reference/javascript/fs/#sizeoptions) | Options defining the base directory of `path` (since 2.6.0). |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`number`\>

A promise resolving to the size in bytes.

#### Example

```typescript
import { size, BaseDirectory } from '@tauri-apps/plugin-fs';
// Get the size of the `$APPDATA/tauri` directory.
const dirSize = await size('tauri', { baseDir: BaseDirectory.AppData });
console.log(dirSize); // 1024
```

#### Since

2.1.0

* * *

### startAccessingSecurityScopedResource()

```ts
function startAccessingSecurityScopedResource(path): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1585](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1585)

Starts accessing a security-scoped resource for the given file URL. This should be called when you’re accessing a file that was opened using a security-scoped URL (e.g., from a file picker).

Note that accessing security-scoped resources is automatically managed by the plugin on iOS, so you don’t need to call this function unless you want to manage the scope manually.

You must call [`stopAccessingSecurityScopedResource`](https://v2.tauri.app/reference/javascript/fs/#stopaccessingsecurityscopedresource) when you’re done accessing the resource.

Platform-specific

-   **iOS:** Starts accessing the security-scoped resource.
-   **Other platforms:** does nothing.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path or `file://` URL of the resource to start accessing. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { startAccessingSecurityScopedResource } from '@tauri-apps/plugin-fs';


const filePath = 'file:///path/to/file.txt';
await startAccessingSecurityScopedResource(filePath);
// ... use the resource ...
```

#### Since

2.5.0

* * *

### stat()

```ts
function stat(path, options?): Promise<FileInfo>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1058](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1058)

Resolves to a [`FileInfo`](https://v2.tauri.app/reference/javascript/fs/#fileinfo) for the specified `path`. Will always follow symlinks but will reject if the symlink points to a path outside of the scope.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file or directory to inspect. |
| `options?` | [`StatOptions`](https://v2.tauri.app/reference/javascript/fs/#statoptions) | Options defining the base directory of `path`. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`FileInfo`](https://v2.tauri.app/reference/javascript/fs/#fileinfo)\>

A promise resolving to the metadata of the file or directory.

#### Example

```typescript
import { stat, BaseDirectory } from '@tauri-apps/plugin-fs';
const fileInfo = await stat("hello.txt", { baseDir: BaseDirectory.AppLocalData });
console.log(fileInfo.isFile); // true
```

#### Since

2.0.0

* * *

### stopAccessingSecurityScopedResource()

```ts
function stopAccessingSecurityScopedResource(path): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1621](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1621)

Stops accessing a security-scoped resource for the given file URL. This should be called when you’re done accessing a file that was opened using a security-scoped URL (e.g., from a file picker) when using manual tracking via [`startAccessingSecurityScopedResource`](https://v2.tauri.app/reference/javascript/fs/#startaccessingsecurityscopedresource).

Platform-specific

-   **iOS:** Stops accessing the security-scoped resource.
-   **Other platforms:** does nothing.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path or `file://` URL of the resource to stop accessing. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { stopAccessingSecurityScopedResource } from '@tauri-apps/plugin-fs';


const filePath = 'file:///path/to/file.txt';
await startAccessingSecurityScopedResource(filePath);
// ... use the resource ...
// when you're done with the resource:
await stopAccessingSecurityScopedResource(filePath);
```

#### Since

2.5.0

* * *

### truncate()

```ts
function truncate(
   path,
   len?,
   options?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1132](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1132)

Truncates or extends the specified file, to reach the specified `len`. If `len` is `0` or not specified, then the entire file contents are truncated.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to truncate or extend. |
| `len?` | `number` | The length the file is resized to, in bytes. Defaults to `0`. |
| `options?` | [`TruncateOptions`](https://v2.tauri.app/reference/javascript/fs/#truncateoptions) | Options defining the base directory of `path`. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { truncate, readTextFile, writeTextFile, BaseDirectory } from '@tauri-apps/plugin-fs';
// truncate the entire file
await truncate("my_file.txt", 0, { baseDir: BaseDirectory.AppLocalData });


// truncate part of the file
const filePath = "file.txt";
await writeTextFile(filePath, "Hello World", { baseDir: BaseDirectory.AppLocalData });
await truncate(filePath, 7, { baseDir: BaseDirectory.AppLocalData });
const data = await readTextFile(filePath, { baseDir: BaseDirectory.AppLocalData });
console.log(data);  // "Hello W"
```

#### Since

2.0.0

* * *

### watch()

```ts
function watch(
   paths,
   cb,
   options?
): Promise<UnwatchFn>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1467](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1467)

Watch changes (after a delay) on files or directories.

Events that happen within the `delayMs` window are grouped and delivered in a single callback call. Requires the `watch` Cargo feature of the Rust plugin to be enabled.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `paths` | \| `string` \| `string`\[\] \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL)\[\] | The path or list of paths to watch. Each path can be a string or a `file://` URL. |
| `cb` | (`event`) => `void` | The callback executed for each batch of file system changes. |
| `options?` | [`DebouncedWatchOptions`](https://v2.tauri.app/reference/javascript/fs/#debouncedwatchoptions) | Options defining the base directory of the paths, the debounce delay and whether directories are watched recursively. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnwatchFn`](https://v2.tauri.app/reference/javascript/fs/#unwatchfn)\>

A promise resolving to a function that stops watching the given paths.

#### Example

```typescript
import { watch, BaseDirectory } from '@tauri-apps/plugin-fs';


const unwatch = await watch(
  'app.conf',
  (event) => console.log(event.type, event.paths),
  { baseDir: BaseDirectory.AppConfig, delayMs: 500 }
);


// stop watching when you are done
unwatch();
```

#### Since

2.0.0

* * *

### watchImmediate()

```ts
function watchImmediate(
   paths,
   cb,
   options?
): Promise<UnwatchFn>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1505](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1505)

Watch changes on files or directories.

Unlike `watch`, changes are reported as soon as they are detected, without a debounce delay. Requires the `watch` Cargo feature of the Rust plugin to be enabled.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `paths` | \| `string` \| `string`\[\] \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL)\[\] | The path or list of paths to watch. Each path can be a string or a `file://` URL. |
| `cb` | (`event`) => `void` | The callback executed for each file system change. |
| `options?` | [`WatchOptions`](https://v2.tauri.app/reference/javascript/fs/#watchoptions) | Options defining the base directory of the paths and whether directories are watched recursively. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnwatchFn`](https://v2.tauri.app/reference/javascript/fs/#unwatchfn)\>

A promise resolving to a function that stops watching the given paths.

#### Example

```typescript
import { watchImmediate, BaseDirectory } from '@tauri-apps/plugin-fs';


const unwatch = await watchImmediate(
  'logs',
  (event) => console.log(event.type, event.paths),
  { baseDir: BaseDirectory.AppLog, recursive: true }
);


// stop watching when you are done
unwatch();
```

#### Since

2.0.0

* * *

### writeFile()

```ts
function writeFile(
   path,
   data,
   options?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1182](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1182)

Write `data` to the given `path`, by default creating a new file if needed, else overwriting.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to write to. |
| `data` | \| [`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\> \| [`ReadableStream`](https://developer.mozilla.org/docs/Web/API/ReadableStream)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>> | The bytes written to the file, either as a buffer or as a stream of chunks. |
| `options?` | [`WriteFileOptions`](https://v2.tauri.app/reference/javascript/fs/#writefileoptions) | Options defining the base directory of `path` and how the file is opened. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { writeFile, BaseDirectory } from '@tauri-apps/plugin-fs';


let encoder = new TextEncoder();
let data = encoder.encode("Hello World");
await writeFile('file.txt', data, { baseDir: BaseDirectory.AppLocalData });
```

#### Since

2.0.0

* * *

### writeTextFile()

```ts
function writeTextFile(
   path,
   data,
   options?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1237](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/fs/guest-js/index.ts#L1237)

Writes UTF-8 string `data` to the given `path`, by default creating a new file if needed, else overwriting.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` \| [`URL`](https://developer.mozilla.org/docs/Web/API/URL) | The path of the file to write to. |
| `data` | `string` | The UTF-8 string written to the file. |
| `options?` | [`WriteFileOptions`](https://v2.tauri.app/reference/javascript/fs/#writefileoptions) | Options defining the base directory of `path` and how the file is opened. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { writeTextFile, BaseDirectory } from '@tauri-apps/plugin-fs';


await writeTextFile('file.txt', "Hello world", { baseDir: BaseDirectory.AppLocalData });
```

#### Since

2.0.0
