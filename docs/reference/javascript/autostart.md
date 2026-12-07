# @tauri-apps/plugin-autostart

Source: https://v2.tauri.app/reference/javascript/autostart/

Automatically launch your application at startup.

## Functions

### disable()

```ts
function disable(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/autostart/guest-js/index.ts#L52](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/autostart/guest-js/index.ts#L52)

Disables autostart for the application.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { disable } from '@tauri-apps/plugin-autostart';
await disable();
```

#### Since

2.0.0

* * *

### enable()

```ts
function enable(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/autostart/guest-js/index.ts#L38](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/autostart/guest-js/index.ts#L38)

Enables autostart for the application.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { enable } from '@tauri-apps/plugin-autostart';
await enable();
```

#### Since

2.0.0

* * *

### isEnabled()

```ts
function isEnabled(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/autostart/guest-js/index.ts#L24](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/autostart/guest-js/index.ts#L24)

Checks whether autostart is enabled for the application.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

A promise resolving to `true` if the application launches at startup, `false` otherwise.

#### Example

```typescript
import { isEnabled } from '@tauri-apps/plugin-autostart';
const enabled = await isEnabled();
```

#### Since

2.0.0
