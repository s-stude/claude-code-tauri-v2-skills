# @tauri-apps/plugin-global-shortcut

Source: https://v2.tauri.app/reference/javascript/global-shortcut/

Register global shortcuts.

## Interfaces

### ShortcutEvent

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L16](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L16)

Payload sent to a shortcut handler when a registered shortcut is pressed or released.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `id` | `number` | Numeric identifier derived from the shortcut’s modifiers and key. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L20](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L20) |
| `shortcut` | `string` | The shortcut definition that triggered this event, e.g. `CommandOrControl+Shift+C`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L18](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L18) |
| `state` | `"Released"` \| `"Pressed"` | Whether the shortcut’s key combination was pressed down or released. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L22](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L22) |

## Type Aliases

### ShortcutHandler

```ts
type ShortcutHandler = (event) => void;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L26](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L26)

Callback invoked with a [ShortcutEvent](https://v2.tauri.app/reference/javascript/global-shortcut/#shortcutevent) whenever a registered shortcut changes state.

#### Parameters

| Parameter | Type |
| --- | --- |
| `event` | [`ShortcutEvent`](https://v2.tauri.app/reference/javascript/global-shortcut/#shortcutevent) |

#### Returns

`void`

## Functions

### isRegistered()

```ts
function isRegistered(shortcut): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L125](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L125)

Determines whether the given shortcut is registered by this application or not.

If the shortcut is registered by another application, it will still return `false`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `shortcut` | `string` | shortcut definition, modifiers and key separated by “+” e.g. CmdOrControl+Q |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

A promise resolving to whether the shortcut is currently registered by this application.

#### Example

```typescript
import { isRegistered } from '@tauri-apps/plugin-global-shortcut';
const registered = await isRegistered('CommandOrControl+P');
```

#### Since

2.0.0

* * *

### register()

```ts
function register(shortcuts, handler): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L58](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L58)

Register a global shortcut or a list of shortcuts.

The handler is called when any of the registered shortcuts are pressed by the user.

If the shortcut is already taken by another application, the handler will not be triggered. Make sure the shortcut is as unique as possible while still taking user experience into consideration.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `shortcuts` | `string` \| `string`\[\] | A shortcut definition, or a list of shortcut definitions, with modifiers and key separated by “+” e.g. CmdOrControl+Q |
| `handler` | [`ShortcutHandler`](https://v2.tauri.app/reference/javascript/global-shortcut/#shortcuthandler) | Shortcut handler callback - takes the triggered shortcut as argument |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { register } from '@tauri-apps/plugin-global-shortcut';


// register a single hotkey
await register('CommandOrControl+Shift+C', (event) => {
  if (event.state === "Pressed") {
      console.log('Shortcut triggered');
  }
});


// or register multiple hotkeys at once
await register(['CommandOrControl+Shift+C', 'Alt+A'], (event) => {
  console.log(`Shortcut ${event.shortcut} triggered`);
});
```

#### Since

2.0.0

* * *

### unregister()

```ts
function unregister(shortcuts): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L89](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L89)

Unregister a global shortcut or a list of shortcuts.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `shortcuts` | `string` \| `string`\[\] | A shortcut definition, or a list of shortcut definitions, with modifiers and key separated by “+” e.g. CmdOrControl+Q |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { unregister } from '@tauri-apps/plugin-global-shortcut';


// unregister a single hotkey
await unregister('CmdOrControl+Space');


// or unregister multiple hotkeys at the same time
await unregister(['CmdOrControl+Space', 'Alt+A']);
```

#### Since

2.0.0

* * *

### unregisterAll()

```ts
function unregisterAll(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L105](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/global-shortcut/guest-js/index.ts#L105)

Unregister all global shortcuts.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { unregisterAll } from '@tauri-apps/plugin-global-shortcut';
await unregisterAll();
```

#### Since

2.0.0
