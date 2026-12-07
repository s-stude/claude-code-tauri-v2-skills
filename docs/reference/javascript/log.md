# @tauri-apps/plugin-log

Source: https://v2.tauri.app/reference/javascript/log/

Configure the Tauri application log system, and access the JavaScript-side log functions.

## Enumerations

### LogLevel

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L29](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L29)

The verbosity level of a log entry, matching the levels of the Rust `log` crate.

#### Enumeration Members

##### Debug

```ts
Debug: 2;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L41](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L41)

The “debug” level.

Designates lower priority information.

##### Error

```ts
Error: 5;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L59](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L59)

The “error” level.

Designates very serious errors.

##### Info

```ts
Info: 3;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L47](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L47)

The “info” level.

Designates useful information.

##### Trace

```ts
Trace: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L35](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L35)

The “trace” level.

Designates very low priority, often extremely verbose, information.

##### Warn

```ts
Warn: 4;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L53](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L53)

The “warn” level.

Designates hazardous situations.

## Interfaces

### LogOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L17](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L17)

Options to associate extra metadata with a log entry.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `file?` | `string` | The name of the file that emitted the log entry. Included in the log record’s target when set. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L19](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L19) |
| `keyValues?` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `string` \| `undefined`\> | Additional structured key-value pairs to attach to the log entry. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L23](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L23) |
| `line?` | `number` | The line number in [`LogOptions.file`](https://v2.tauri.app/reference/javascript/log/#file) that emitted the log entry. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L21](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L21) |

## Functions

### attachConsole()

```ts
function attachConsole(): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L321](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L321)

Attaches a listener that writes log entries to the console as they come in.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`UnlistenFn`\>

a promise resolving to a function to cancel the listener.

#### Example

```typescript
import { attachConsole } from '@tauri-apps/plugin-log';


const detach = await attachConsole();


// detach the listener later
detach();
```

#### Since

2.0.0

* * *

### attachLogger()

```ts
function attachLogger(fn): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L289](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L289)

Attaches a listener for the log, and calls the passed function for each log entry.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `fn` | `LoggerFn` | a function to call for every log entry emitted by the Rust side. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`UnlistenFn`\>

a promise resolving to a function to cancel the listener.

#### Example

```typescript
import { attachLogger } from '@tauri-apps/plugin-log';


const detach = await attachLogger(({ level, message }) => {
  console.log(`[${level}] ${message}`);
});


// detach the listener later
detach();
```

#### Since

2.0.0

* * *

### debug()

```ts
function debug(message, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L233](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L233)

Logs a message at the debug level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | the message to log. |
| `options?` | [`LogOptions`](https://v2.tauri.app/reference/javascript/log/#logoptions) | additional metadata (file, line, key-values) to attach to the log entry. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { debug } from '@tauri-apps/plugin-log';


const pos = { x: 3.234, y: -1.223 };


debug(`New position: x: {pos.x}, y: {pos.y}`);
```

#### Since

2.0.0

* * *

### error()

```ts
function error(message, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L164](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L164)

Logs a message at the error level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | the message to log. |
| `options?` | [`LogOptions`](https://v2.tauri.app/reference/javascript/log/#logoptions) | additional metadata (file, line, key-values) to attach to the log entry. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { error } from '@tauri-apps/plugin-log';


const err_info = "No connection";
const port = 22;


error(`Error: ${err_info} on port ${port}`);
```

#### Since

2.0.0

* * *

### info()

```ts
function info(message, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L210](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L210)

Logs a message at the info level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | the message to log. |
| `options?` | [`LogOptions`](https://v2.tauri.app/reference/javascript/log/#logoptions) | additional metadata (file, line, key-values) to attach to the log entry. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { info } from '@tauri-apps/plugin-log';


const conn_info = { port: 40, speed: 3.20 };


info(`Connected to port {conn_info.port} at {conn_info.speed} Mb/s`);
```

#### Since

2.0.0

* * *

### trace()

```ts
function trace(message, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L256](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L256)

Logs a message at the trace level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | the message to log. |
| `options?` | [`LogOptions`](https://v2.tauri.app/reference/javascript/log/#logoptions) | additional metadata (file, line, key-values) to attach to the log entry. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { trace } from '@tauri-apps/plugin-log';


let pos = { x: 3.234, y: -1.223 };


trace(`Position is: x: {pos.x}, y: {pos.y}`);
```

#### Since

2.0.0

* * *

### warn()

```ts
function warn(message, options?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L187](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/log/guest-js/index.ts#L187)

Logs a message at the warn level.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | the message to log. |
| `options?` | [`LogOptions`](https://v2.tauri.app/reference/javascript/log/#logoptions) | additional metadata (file, line, key-values) to attach to the log entry. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { warn } from '@tauri-apps/plugin-log';


const warn_description = "Invalid Input";


warn(`Warning! {warn_description}!`);
```

#### Since

2.0.0
