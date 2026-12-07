# @tauri-apps/plugin-window-state

Source: https://v2.tauri.app/reference/javascript/window-state/

Save and restore window positions and sizes.

## Enumerations

### StateFlags

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L18](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L18)

Flags controlling which parts of a window’s state are saved and restored. Combine multiple flags with the bitwise OR operator (`|`).

#### Enumeration Members

##### ALL

```ts
ALL: 63;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L32](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L32)

Save and restore every flag above.

##### DECORATIONS

```ts
DECORATIONS: 16;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L28](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L28)

Save and restore whether the window has decorations.

##### FULLSCREEN

```ts
FULLSCREEN: 32;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L30](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L30)

Save and restore whether the window is fullscreen.

##### MAXIMIZED

```ts
MAXIMIZED: 4;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L24](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L24)

Save and restore whether the window is maximized.

##### POSITION

```ts
POSITION: 2;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L22](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L22)

Save and restore the window position.

##### SIZE

```ts
SIZE: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L20](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L20)

Save and restore the window size.

##### VISIBLE

```ts
VISIBLE: 8;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L26](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L26)

Save and restore whether the window is visible.

## Functions

### filename()

```ts
function filename(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L102](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L102)

Get the name of the file used to store window state.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

A promise resolving to the name of the file used to store window state.

#### Example

```typescript
import { filename } from '@tauri-apps/plugin-window-state';


const name = await filename();
```

#### Since

2.0.0

* * *

### restoreState()

```ts
function restoreState(label, flags?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L66](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L66)

Restore the state for the specified window from disk.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | The label of the window to restore. |
| `flags?` | [`StateFlags`](https://v2.tauri.app/reference/javascript/window-state/#stateflags) | Which parts of the state to restore. Defaults to the flags passed to the plugin `Builder` (all flags if none were set). |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { restoreState, StateFlags } from '@tauri-apps/plugin-window-state';


await restoreState('main', StateFlags.ALL);
```

#### Since

2.0.0

* * *

### restoreStateCurrent()

```ts
function restoreStateCurrent(flags?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L86](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L86)

Restore the state for the current window from disk.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `flags?` | [`StateFlags`](https://v2.tauri.app/reference/javascript/window-state/#stateflags) | Which parts of the state to restore. Defaults to the flags passed to the plugin `Builder` (all flags if none were set). |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { restoreStateCurrent, StateFlags } from '@tauri-apps/plugin-window-state';


await restoreStateCurrent(StateFlags.ALL);
```

#### Since

2.0.0

* * *

### saveWindowState()

```ts
function saveWindowState(flags?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L48](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/window-state/guest-js/index.ts#L48)

Save the state of all open windows to disk.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `flags?` | [`StateFlags`](https://v2.tauri.app/reference/javascript/window-state/#stateflags) | Which parts of the state to save. Defaults to the flags passed to the plugin `Builder` (all flags if none were set). |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { saveWindowState, StateFlags } from '@tauri-apps/plugin-window-state';


await saveWindowState(StateFlags.ALL);
```

#### Since

2.0.0
