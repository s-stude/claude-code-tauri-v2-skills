# @tauri-apps/plugin-clipboard-manager

Source: https://v2.tauri.app/reference/javascript/clipboard-manager/

Read and write to the system clipboard.

## Functions

### clear()

```ts
function clear(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L155](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L155)

Clears the clipboard.

Platform-specific

-   **Android:** Only supported on SDK 28+. For older releases we write an empty string to the clipboard instead.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { clear } from '@tauri-apps/plugin-clipboard-manager';
await clear();
```

#### Since

2.0.0

* * *

### readImage()

```ts
function readImage(): Promise<Image>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L105](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L105)

Gets the clipboard content as Uint8Array image.

Platform-specific

-   **Android / iOS:** Not supported.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`Image`\>

A promise resolving to the clipboard contents as an Image.

#### Example

```typescript
import { readImage } from '@tauri-apps/plugin-clipboard-manager';


const clipboardImage = await readImage();
const blob = new Blob([await clipboardImage.rgba()], { type: 'image' })
const url = URL.createObjectURL(blob)
```

#### Since

2.0.0

* * *

### readText()

```ts
function readText(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L50](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L50)

Gets the clipboard content as plain text.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

A promise resolving to the clipboard contents as plain text.

#### Example

```typescript
import { readText } from '@tauri-apps/plugin-clipboard-manager';
const clipboardText = await readText();
```

#### Since

2.0.0

* * *

### writeHtml()

```ts
function writeHtml(html, altText?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L134](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L134)

-   Writes HTML or fallbacks to write provided plain text to the clipboard.

Platform-specific

-   **Android / iOS:** Not supported.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `html` | `string` | The HTML markup to write to the clipboard. |
| `altText?` | `string` | The plain text fallback written alongside the HTML, used by targets that cannot render it. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { writeHtml } from '@tauri-apps/plugin-clipboard-manager';
await writeHtml('<h1>Tauri is awesome!</h1>', 'plaintext');
// The following will write "<h1>Tauri is awesome</h1>" as plain text
await writeHtml('<h1>Tauri is awesome!</h1>', '<h1>Tauri is awesome</h1>');
// we can read html data only as a string so there's just readText(), no readHtml()
assert(await readText(), '<h1>Tauri is awesome!</h1>');
```

#### Since

2.0.0

* * *

### writeImage()

```ts
function writeImage(image): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L79](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L79)

Writes image buffer to the clipboard.

Platform-specific

-   **Android / iOS:** Not supported.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `image` | \| `string` \| `Image` \| [`ArrayBuffer`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer) \| [`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\> \| `number`\[\] | The image to write, as a path, raw RGBA bytes, or an existing Image. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { writeImage } from '@tauri-apps/plugin-clipboard-manager';
const buffer = [
  // A red pixel
  255, 0, 0, 255,


 // A green pixel
  0, 255, 0, 255,
];
await writeImage(buffer);
```

#### Since

2.0.0

* * *

### writeSecret()

```ts
function writeSecret(text): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L178](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L178)

Writes sensitive plain text, such as a password, to the clipboard.

The text is marked so the system doesn’t keep or share it: on Windows it is excluded from clipboard history and cloud sync, on macOS and Linux clipboard managers are asked to skip it, on Android it is flagged as sensitive so the clipboard preview hides it, and on iOS it is not synced to other devices.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` | The plain text to write to the clipboard. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { writeSecret } from '@tauri-apps/plugin-clipboard-manager';
await writeSecret('my-password');
```

#### Since

2.5.0

* * *

### writeText()

```ts
function writeText(text, opts?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L30](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/clipboard-manager/guest-js/index.ts#L30)

Writes plain text to the clipboard.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` | The plain text to write to the clipboard. |
| `opts?` | { `label?`: `string`; } | Additional configuration for the write operation. |
| `opts.label?` | `string` | A label describing the copied content. **Android only**, ignored on other platforms. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { writeText, readText } from '@tauri-apps/plugin-clipboard-manager';
await writeText('Tauri is awesome!');
assert(await readText(), 'Tauri is awesome!');
```

#### Since

2.0.0
