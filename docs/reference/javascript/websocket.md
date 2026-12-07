# @tauri-apps/plugin-websocket

Source: https://v2.tauri.app/reference/javascript/websocket/

Open a WebSocket connection using a Rust client in JS.

## Classes

### default

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L86](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L86)

A WebSocket connection, created with [WebSocket.connect](https://v2.tauri.app/reference/javascript/websocket/#connect).

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new default(id, listeners): default;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L107](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L107)

Creates a [WebSocket](https://v2.tauri.app/reference/javascript/websocket/#default) wrapper around an already-open connection.

This is used internally by [WebSocket.connect](https://v2.tauri.app/reference/javascript/websocket/#connect); use that instead of calling this constructor directly.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `number` | The identifier of the connection returned by the Rust side. |
| `listeners` | [`Set`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Set)<(`arg`) => `void`\> | The set of callbacks to notify when a message is received. |

###### Returns

[`default`](https://v2.tauri.app/reference/javascript/websocket/#default)

###### Example

```typescript
import WebSocket from '@tauri-apps/plugin-websocket';


// internally used by `WebSocket.connect`; prefer calling that instead
const ws = await WebSocket.connect('wss://example.com');
```

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `id` | `number` | The identifier of the underlying connection managed by the Rust side. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L88](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L88) |

#### Methods

##### addListener()

```ts
addListener(cb): () => void;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L165](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L165)

Adds a listener that is called whenever a message is received on this connection, including an error message (as a `'Close'` message) when the underlying stream fails.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `cb` | (`arg`) => `void` | The callback invoked with each received [Message](https://v2.tauri.app/reference/javascript/websocket/#message). |

###### Returns

A function that removes the listener when called.

() => `void`

###### Example

```typescript
import WebSocket from '@tauri-apps/plugin-websocket';


const ws = await WebSocket.connect('wss://example.com');
const unlisten = ws.addListener((message) => console.log(message));
```

##### disconnect()

```ts
disconnect(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L218](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L218)

Closes the WebSocket connection, sending a normal closure (`1000`) close frame to the server.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import WebSocket from '@tauri-apps/plugin-websocket';


const ws = await WebSocket.connect('wss://example.com');
await ws.disconnect();
```

##### send()

```ts
send(message): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L189](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L189)

Sends a message through the WebSocket connection.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | \| `string` \| `number`\[\] \| [`Message`](https://v2.tauri.app/reference/javascript/websocket/#message) | The message to send: a plain string (sent as a `'Text'` message), a numeric array (sent as a `'Binary'` message), or an explicit [Message](https://v2.tauri.app/reference/javascript/websocket/#message) object. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise resolving when the message has been sent.

###### Example

```typescript
import WebSocket from '@tauri-apps/plugin-websocket';


const ws = await WebSocket.connect('wss://example.com');
await ws.send('Hello World');
await ws.send([1, 2, 3]);
await ws.send({ type: 'Text', data: 'Hello World' });
```

##### connect()

```ts
static connect(url, config?): Promise<default>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L127](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L127)

Opens a WebSocket connection to the given URL.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `string` | The URL to connect to, e.g. `ws://` or `wss://` (the latter requires one of the plugin’s TLS Cargo features to be enabled). |
| `config?` | [`ConnectionConfig`](https://v2.tauri.app/reference/javascript/websocket/#connectionconfig) | Configuration forwarded to the underlying `tungstenite` client. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`default`](https://v2.tauri.app/reference/javascript/websocket/#default)\>

A promise resolving to the connected [WebSocket](https://v2.tauri.app/reference/javascript/websocket/#default).

###### Example

```typescript
import WebSocket from '@tauri-apps/plugin-websocket';


const ws = await WebSocket.connect('wss://example.com');
```

###### Since

2.0.0

## Interfaces

### CloseFrame

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L64](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L64)

The code and reason sent (or received) when a WebSocket connection is closed.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `code` | `number` | The WebSocket close status code, e.g. `1000` for a normal closure. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L66](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L66) |
| `reason` | `string` | A human-readable explanation for why the connection was closed. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L68](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L68) |

* * *

### ConnectionConfig

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L16](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L16)

Configuration used to open a WebSocket connection, forwarded to the underlying `tungstenite` client.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `acceptUnmaskedFrames?` | `boolean` | When set to true, the server will accept and handle unmasked frames from the client. According to the RFC 6455, the server must close the connection to the client in such cases, however it seems like there are some popular libraries that are sending unmasked frames, ignoring the RFC. By default this option is set to false, i.e. according to RFC 6455. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L44](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L44) |
| `headers?` | `HeadersInit` | Additional connect request headers. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L48](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L48) |
| `maxFrameSize?` | `number` \| `"none"` | The maximum size of a single incoming message frame. The string “none” means no size limit. The limit is for frame payload NOT including the frame header. The default value is 16 MiB which should be reasonably big for all normal use-cases but small enough to prevent memory eating by a malicious user. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L40](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L40) |
| `maxMessageSize?` | `number` \| `"none"` | The maximum size of an incoming message. The string “none” means no size limit. The default value is 64 MiB which should be reasonably big for all normal use-cases but small enough to prevent memory eating by a malicious user. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L36](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L36) |
| `maxWriteBufferSize?` | `number` | The max size of the write buffer in bytes. Setting this can provide backpressure in the case the write buffer is filling up due to write errors. The default value is unlimited. Note: The write buffer only builds up past write\_buffer\_size when writes to the underlying stream are failing. So the write buffer can not fill up if you are not observing write errors. Note: Should always be at least write\_buffer\_size + 1 message and probably a little more depending on error handling strategy. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L32](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L32) |
| `readBufferSize?` | `number` | Read buffer capacity. The default value is 128 KiB. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L20](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L20) |
| `writeBufferSize?` | `number` | The target minimum size of the write buffer to reach before writing the data to the underlying stream. The default value is 128 KiB. If set to 0 each message will be eagerly written to the underlying stream. It is often more optimal to allow them to buffer a little, hence the default value. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L25](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L25) |

* * *

### MessageKind

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L54](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L54)

A tagged WebSocket message, discriminated by its `type` field.

#### Type Parameters

| Type Parameter |
| --- |
| `T` |
| `D` |

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `data` | `D` | The message payload, whose shape depends on [MessageKind.type](https://v2.tauri.app/reference/javascript/websocket/#type). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L58](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L58) |
| `type` | `T` | The kind of message, e.g. `'Text'`, `'Binary'`, `'Ping'`, `'Pong'` or `'Close'`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L56](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L56) |

## Type Aliases

### Message

```ts
type Message =
  | MessageKind<"Text", string>
  | MessageKind<"Binary", number[]>
  | MessageKind<"Ping", number[]>
  | MessageKind<"Pong", number[]>
| MessageKind<"Close", CloseFrame | null>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L74](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/websocket/guest-js/index.ts#L74)

A message sent to or received from a WebSocket connection.
