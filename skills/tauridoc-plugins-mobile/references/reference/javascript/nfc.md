# @tauri-apps/plugin-nfc

Source: https://v2.tauri.app/reference/javascript/nfc/

Read and write NFC tags on Android and iOS.

This plugin is mobile only, the APIs reject on desktop platforms.

## Enumerations

### NFCTypeNameFormat

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L151](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L151)

The Type Name Format (TNF) of an NDEF record, which defines how the record type is interpreted.

#### Enumeration Members

##### AbsoluteURI

```ts
AbsoluteURI: 3;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L162](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L162)

The record type is an absolute URI as defined in RFC 3986.

##### Empty

```ts
Empty: 0;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L153](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L153)

The record is empty: type, identifier and payload must be empty.

##### Media

```ts
Media: 2;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L160](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L160)

The record type is a MIME media type as defined in RFC 2046, e.g. `text/plain`.

##### NfcExternal

```ts
NfcExternal: 4;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L164](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L164)

The record type is an NFC Forum external type, i.e. a type namespaced by its issuer.

##### NfcWellKnown

```ts
NfcWellKnown: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L158](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L158)

The record type is an NFC Forum well known type, defined by a Record Type Definition (RTD) such as [RTD\_TEXT](https://v2.tauri.app/reference/javascript/nfc/#rtd_text) or [RTD\_URI](https://v2.tauri.app/reference/javascript/nfc/#rtd_uri).

##### Unchanged

```ts
Unchanged: 6;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L174](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L174)

The record is a middle or last chunk of a chunked record and inherits the type of the first chunk, so its own type must be empty.

##### Unknown

```ts
Unknown: 5;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L169](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L169)

The record type is unknown: the type must be empty and the payload interpretation is left to the application.

* * *

### TechKind

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L48](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L48)

The NFC technologies a tag can support, mirroring the `android.nfc.tech` classes.

**Android only**, used by the `techLists` filter of an `ndef` [ScanKind](https://v2.tauri.app/reference/javascript/nfc/#scankind).

#### Enumeration Members

##### IsoDep

```ts
IsoDep: 0;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L50](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L50)

ISO-DEP (ISO 14443-4) properties and I/O operations.

##### MifareClassic

```ts
MifareClassic: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L52](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L52)

MIFARE Classic properties and I/O operations.

##### MifareUltralight

```ts
MifareUltralight: 2;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L54](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L54)

MIFARE Ultralight and MIFARE Ultralight C properties and I/O operations.

##### Ndef

```ts
Ndef: 3;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L56](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L56)

NDEF data and operations on tags that are already formatted as NDEF.

##### NdefFormatable

```ts
NdefFormatable: 4;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L58](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L58)

Formatting operations on tags that can be formatted as NDEF but are not yet.

##### NfcA

```ts
NfcA: 5;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L60](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L60)

NFC-A (ISO 14443-3A) properties and I/O operations.

##### NfcB

```ts
NfcB: 6;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L62](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L62)

NFC-B (ISO 14443-3B) properties and I/O operations.

##### NfcBarcode

```ts
NfcBarcode: 7;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L64](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L64)

NFC Barcode (Kovio NFC Barcode) properties and I/O operations.

##### NfcF

```ts
NfcF: 8;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L66](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L66)

NFC-F (JIS 6319-4) properties and I/O operations.

##### NfcV

```ts
NfcV: 9;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L68](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L68)

NFC-V (ISO 15693) properties and I/O operations.

## Interfaces

### NFCRecord

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L207](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L207)

An NDEF record to be written to a tag.

Use [record](https://v2.tauri.app/reference/javascript/nfc/#record), [textRecord](https://v2.tauri.app/reference/javascript/nfc/#textrecord) or [uriRecord](https://v2.tauri.app/reference/javascript/nfc/#urirecord) to create one.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `format` | [`NFCTypeNameFormat`](https://v2.tauri.app/reference/javascript/nfc/#nfctypenameformat) | The Type Name Format (TNF) of the record. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L209](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L209) |
| `id` | `number`\[\] | The record identifier. Can be empty. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L217](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L217) |
| `kind` | `number`\[\] | The record type, interpreted according to [NFCRecord.format](https://v2.tauri.app/reference/javascript/nfc/#format). For well known records this is a Record Type Definition (RTD) value such as [RTD\_TEXT](https://v2.tauri.app/reference/javascript/nfc/#rtd_text) or [RTD\_URI](https://v2.tauri.app/reference/javascript/nfc/#rtd_uri). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L215](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L215) |
| `payload` | `number`\[\] | The record payload bytes. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L219](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L219) |

* * *

### ScanOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L119](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L119)

Options for the [scan](https://v2.tauri.app/reference/javascript/nfc/#scan) function.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `keepSessionAlive?` | `boolean` | Whether the connection to the scanned tag must be kept open after the scan resolves, so that a following [write](https://v2.tauri.app/reference/javascript/nfc/#write) call writes to that tag instead of scanning a new one. Defaults to `false`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L125](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L125) |
| `message?` | `string` | Message displayed in the UI. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L127](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L127) |
| `successMessage?` | `string` | Message displayed in the UI when the message has been read. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L129](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L129) |

* * *

### Tag

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L193](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L193)

An NFC tag that has been scanned.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `id` | `number`\[\] | The tag identifier bytes, as reported by the operating system. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L195](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L195) |
| `kind` | `string`\[\] | The technologies the tag supports, e.g. `["android.nfc.tech.Ndef"]` on Android. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L197](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L197) |
| `records` | [`TagRecord`](https://v2.tauri.app/reference/javascript/nfc/#tagrecord)\[\] | The NDEF records stored on the tag. Empty when the tag holds no NDEF message. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L199](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L199) |

* * *

### TagRecord

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L178](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L178)

An NDEF record read from a scanned tag.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `id` | `number`\[\] | The record identifier bytes. Can be empty. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L187](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L187) |
| `kind` | `number`\[\] | The record type bytes. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L185](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L185) |
| `payload` | `number`\[\] | The record payload bytes. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L189](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L189) |
| `tnf` | [`NFCTypeNameFormat`](https://v2.tauri.app/reference/javascript/nfc/#nfctypenameformat) | The Type Name Format (TNF) of the record, which defines how [TagRecord.kind](https://v2.tauri.app/reference/javascript/nfc/#kind-2) is interpreted. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L183](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L183) |

* * *

### UriFilter

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L34](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L34)

Filters the tags to scan by the URI of their payload.

Every property is optional and only the ones that are set take part in the filter. **Android only**, the iOS implementation ignores this filter.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `host?` | `string` | Only match URIs with this authority (host), e.g. `tauri.app`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L38](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L38) |
| `pathPrefix?` | `string` | Only match URIs whose path starts with this prefix, e.g. `/docs`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L40](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L40) |
| `scheme?` | `string` | Only match URIs with this scheme, e.g. `https`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L36](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L36) |

* * *

### WriteOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L133](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L133)

Options for the [write](https://v2.tauri.app/reference/javascript/nfc/#write) function.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `kind?` | [`ScanKind`](https://v2.tauri.app/reference/javascript/nfc/#scankind) | The kind of scan to perform to find the tag to write to. Required on Android unless a [scan](https://v2.tauri.app/reference/javascript/nfc/#scan) session is kept alive. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L138](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L138) |
| `message?` | `string` | Message displayed in the UI when reading the tag. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L140](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L140) |
| `successfulReadMessage?` | `string` | Message displayed in the UI when the tag has been read. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L142](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L142) |
| `successMessage?` | `string` | Message displayed in the UI when the message has been written. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L144](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L144) |

## Type Aliases

### ScanKind

```ts
type ScanKind =
  | {
  mimeType?: string;
  type: "tag";
  uri?: UriFilter;
}
  | {
  mimeType?: string;
  techLists?: TechKind[][];
  type: "ndef";
  uri?: UriFilter;
};
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L76](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L76)

The kind of scan to perform, which defines which tags are matched.

Use `tag` to match any discovered tag and `ndef` to only match tags carrying an NDEF message.

#### Union Members

##### Type Literal

```ts
{
  mimeType?: string;
  type: "tag";
  uri?: UriFilter;
}
```

| Name | Type | Description | Defined in |
| --- | --- | --- | --- |
| `mimeType?` | `string` | Only match tags whose payload has this MIME type, e.g. `text/plain`. **Android only**. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L83](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L83) |
| `type` | `"tag"` | Matches any tag that is discovered, whether it carries an NDEF message or not. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L79](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L79) |
| `uri?` | [`UriFilter`](https://v2.tauri.app/reference/javascript/nfc/#urifilter) | Only match tags whose payload URI matches this filter. **Android only**. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L81](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L81) |

* * *

##### Type Literal

```ts
{
  mimeType?: string;
  techLists?: TechKind[][];
  type: "ndef";
  uri?: UriFilter;
}
```

| Name | Type | Description | Defined in |
| --- | --- | --- | --- |
| `mimeType?` | `string` | Only match tags whose NDEF payload has this MIME type, e.g. `text/plain`. **Android only**. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L94](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L94) |
| `techLists?` | [`TechKind`](https://v2.tauri.app/reference/javascript/nfc/#techkind)\[\]\[\] | Each of the tech-lists is considered independently and the activity is considered a match if any single tech-list matches the tag that was discovered. This provides AND and OR semantics for filtering desired techs. See [https://developer.android.com/reference/android/nfc/NfcAdapter#ACTION\_TECH\_DISCOVERED](https://developer.android.com/reference/android/nfc/NfcAdapter#ACTION_TECH_DISCOVERED) for more information. Examples `import { TechKind } from "@tauri-apps/plugin-nfc" const techLists = [ // capture anything using NfcF [TechKind.NfcF], // capture all MIFARE Classics with NDEF payloads [TechKind.NfcA, TechKind.MifareClassic, TechKind.Ndef] ]` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L115](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L115) |
| `type` | `"ndef"` | Only matches tags that carry an NDEF message. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L87](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L87) |
| `uri?` | [`UriFilter`](https://v2.tauri.app/reference/javascript/nfc/#urifilter) | Only match tags whose NDEF payload URI matches this filter. **Android only**. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L89](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L89) |

## Variables

### RTD\_TEXT

```ts
const RTD_TEXT: number[];
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L20](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L20)

Record Type Definition (RTD) of an NDEF well known text record, the `"T"` (`0x54`) byte.

#### Since

2.0.0

* * *

### RTD\_URI

```ts
const RTD_URI: number[];
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L26](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L26)

Record Type Definition (RTD) of an NDEF well known URI record, the `"U"` (`0x55`) byte.

#### Since

2.0.0

## Functions

### isAvailable()

```ts
function isAvailable(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L464](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L464)

Checks whether NFC is supported by the device and currently usable by the app.

Resolves to `false` on Android when the device has no NFC adapter or NFC is disabled in the device settings, and on iOS when the `NFCReaderUsageDescription` entry is missing from the `Info.plist` file or NFC tag reading is unavailable.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

A promise resolving to whether NFC is available on the device.

#### Example

```typescript
import { isAvailable } from '@tauri-apps/plugin-nfc';
const canScan = await isAvailable();
```

#### Since

2.0.0

* * *

### record()

```ts
function record(
   format,
   kind,
   id,
   payload
): NFCRecord;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L242](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L242)

Creates an NDEF record with the given type name format, type, identifier and payload.

Strings are encoded as UTF-8 byte arrays.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `format` | [`NFCTypeNameFormat`](https://v2.tauri.app/reference/javascript/nfc/#nfctypenameformat) | The Type Name Format (TNF) of the record. |
| `kind` | `string` \| `number`\[\] | The record type, interpreted according to `format`. |
| `id` | `string` \| `number`\[\] | The record identifier. Use an empty string or array when the record has none. |
| `payload` | `string` \| `number`\[\] | The record payload. |

#### Returns

[`NFCRecord`](https://v2.tauri.app/reference/javascript/nfc/#nfcrecord)

The NDEF record, ready to be written with [write](https://v2.tauri.app/reference/javascript/nfc/#write).

#### Example

```typescript
import { record, NFCTypeNameFormat, write } from '@tauri-apps/plugin-nfc';
const mimeRecord = record(NFCTypeNameFormat.Media, 'text/plain', '', 'hello world');
await write([mimeRecord], { kind: { type: 'ndef' } });
```

#### Since

2.0.0

* * *

### scan()

```ts
function scan(kind, options?): Promise<Tag>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L404](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L404)

Scans an NFC tag, resolving when a tag matching the given filters is read.

See [https://developer.android.com/develop/connectivity/nfc/nfc#ndef](https://developer.android.com/develop/connectivity/nfc/nfc#ndef) for more information.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `kind` | [`ScanKind`](https://v2.tauri.app/reference/javascript/nfc/#scankind) | The kind of scan to perform, which defines how tags are matched. |
| `options?` | [`ScanOptions`](https://v2.tauri.app/reference/javascript/nfc/#scanoptions) | Additional scan options such as the iOS UI messages and whether the session must be kept alive for a following [write](https://v2.tauri.app/reference/javascript/nfc/#write) call. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Tag`](https://v2.tauri.app/reference/javascript/nfc/#tag)\>

A promise resolving to the tag that has been scanned.

#### Example

```typescript
import { scan } from '@tauri-apps/plugin-nfc';
const tag = await scan({ type: 'tag' });
```

#### Since

2.0.0

* * *

### textRecord()

```ts
function textRecord(
   text,
   id?,
   language?
): NFCRecord;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L281](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L281)

Creates an NDEF well known text record ([RTD\_TEXT](https://v2.tauri.app/reference/javascript/nfc/#rtd_text)).

The payload is the UTF-8 encoded text prefixed by the language code and by a status byte holding the length of that language code.

#### Parameters

| Parameter | Type | Default value | Description |
| --- | --- | --- | --- |
| `text` | `string` | `undefined` | The text to store in the record. |
| `id?` | `string` \| `number`\[\] | `undefined` | The record identifier. Defaults to an empty identifier. |
| `language?` | `string` | `'en'` | The IANA language code of the text. Defaults to `en`. |

#### Returns

[`NFCRecord`](https://v2.tauri.app/reference/javascript/nfc/#nfcrecord)

The NDEF record, ready to be written with [write](https://v2.tauri.app/reference/javascript/nfc/#write).

#### Example

```typescript
import { textRecord, write } from '@tauri-apps/plugin-nfc';
await write([textRecord('hello world')], { kind: { type: 'ndef' } });
```

#### Since

2.0.0

* * *

### uriRecord()

```ts
function uriRecord(uri, id?): NFCRecord;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L372](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L372)

Creates an NDEF well known URI record ([RTD\_URI](https://v2.tauri.app/reference/javascript/nfc/#rtd_uri)).

The URI is encoded with the NDEF URI abbreviation scheme: a known prefix such as `https://` is replaced by the identifier code byte that starts the payload.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `uri` | `string` | The URI to store in the record. |
| `id?` | `string` \| `number`\[\] | The record identifier. Defaults to an empty identifier. |

#### Returns

[`NFCRecord`](https://v2.tauri.app/reference/javascript/nfc/#nfcrecord)

The NDEF record, ready to be written with [write](https://v2.tauri.app/reference/javascript/nfc/#write).

#### Example

```typescript
import { uriRecord, write } from '@tauri-apps/plugin-nfc';
await write([uriRecord('https://tauri.app')], { kind: { type: 'ndef' } });
```

#### Since

2.0.0

* * *

### write()

```ts
function write(records, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L432](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/nfc/guest-js/index.ts#L432)

Write to an NFC tag.

If you did not previously call [scan](https://v2.tauri.app/reference/javascript/nfc/#scan) with [ScanOptions.keepSessionAlive](https://v2.tauri.app/reference/javascript/nfc/#keepsessionalive) set to true, it will first scan the tag then write to it.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `records` | [`NFCRecord`](https://v2.tauri.app/reference/javascript/nfc/#nfcrecord)\[\] | The NDEF records to write to the tag. |
| `options?` | [`WriteOptions`](https://v2.tauri.app/reference/javascript/nfc/#writeoptions) | Additional write options such as the kind of scan used to find the tag and the iOS UI messages. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { uriRecord, write } from '@tauri-apps/plugin-nfc';
await write([uriRecord('https://tauri.app')], { kind: { type: 'ndef' } });
```

#### Since

2.0.0
