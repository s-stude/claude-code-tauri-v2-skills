# @tauri-apps/plugin-positioner

Source: https://v2.tauri.app/reference/javascript/positioner/

Move the window to well-known positions, including positions relative to the tray icon.

## Enumerations

### Position

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L18](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L18)

Well known window positions.

#### Enumeration Members

##### BottomCenter

```ts
BottomCenter: 5;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L30](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L30)

Bottom center of the screen.

##### BottomLeft

```ts
BottomLeft: 2;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L24](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L24)

Bottom left corner of the screen.

##### BottomRight

```ts
BottomRight: 3;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L26](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L26)

Bottom right corner of the screen.

##### Center

```ts
Center: 8;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L36](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L36)

Center of the screen.

##### LeftCenter

```ts
LeftCenter: 6;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L32](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L32)

Vertically centered on the left edge of the screen.

##### RightCenter

```ts
RightCenter: 7;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L34](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L34)

Vertically centered on the right edge of the screen.

##### TopCenter

```ts
TopCenter: 4;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L28](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L28)

Top center of the screen.

##### TopLeft

```ts
TopLeft: 0;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L20](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L20)

Top left corner of the screen.

##### TopRight

```ts
TopRight: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L22](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L22)

Top right corner of the screen.

##### TrayBottomCenter

```ts
TrayBottomCenter: 14;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L66](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L66)

Directly below the tray icon, horizontally centered on it. Requires the `tray-icon` feature and the tray icon’s events to be forwarded through [handleIconState](https://v2.tauri.app/reference/javascript/positioner/#handleiconstate).

##### TrayBottomLeft

```ts
TrayBottomLeft: 10;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L46](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L46)

Directly below the tray icon, aligned with its left edge. Requires the `tray-icon` feature and the tray icon’s events to be forwarded through [handleIconState](https://v2.tauri.app/reference/javascript/positioner/#handleiconstate).

##### TrayBottomRight

```ts
TrayBottomRight: 12;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L56](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L56)

Directly below the tray icon, aligned with its right edge. Requires the `tray-icon` feature and the tray icon’s events to be forwarded through [handleIconState](https://v2.tauri.app/reference/javascript/positioner/#handleiconstate).

##### TrayCenter

```ts
TrayCenter: 13;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L61](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L61)

Above the tray icon, horizontally centered on it. Requires the `tray-icon` feature and the tray icon’s events to be forwarded through [handleIconState](https://v2.tauri.app/reference/javascript/positioner/#handleiconstate).

##### TrayLeft

```ts
TrayLeft: 9;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L41](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L41)

Above the tray icon, aligned with its left edge. Requires the `tray-icon` feature and the tray icon’s events to be forwarded through [handleIconState](https://v2.tauri.app/reference/javascript/positioner/#handleiconstate).

##### TrayRight

```ts
TrayRight: 11;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L51](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L51)

Above the tray icon, aligned with its right edge. Requires the `tray-icon` feature and the tray icon’s events to be forwarded through [handleIconState](https://v2.tauri.app/reference/javascript/positioner/#handleiconstate).

## Functions

### handleIconState()

```ts
function handleIconState(event): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L135](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L135)

Reports the tray icon’s current position and size so the `Tray*` [Position](https://v2.tauri.app/reference/javascript/positioner/#position) variants can be resolved.

This is an internal helper meant to be called from the tray icon’s event handler (the `action` callback passed to `TrayIcon.new()`), forwarding every TrayIconEvent it receives so that [moveWindow](https://v2.tauri.app/reference/javascript/positioner/#movewindow) and [moveWindowConstrained](https://v2.tauri.app/reference/javascript/positioner/#movewindowconstrained) can later position the window relative to the tray icon.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | `TrayIconEvent` | The tray icon event to read the position and size from. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { handleIconState } from '@tauri-apps/plugin-positioner'
import { TrayIcon, type TrayIconEvent } from '@tauri-apps/api/tray'


const action = async (event: TrayIconEvent) => {
  await handleIconState(event)
}


const tray = await TrayIcon.new({ id: 'main', action })
```

#### Since

2.0.0

* * *

### moveWindow()

```ts
function moveWindow(to): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L83](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L83)

Moves the `Window` to the given [Position](https://v2.tauri.app/reference/javascript/positioner/#position) using `WindowExt.move_window()` All positions are relative to the **current** screen.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `to` | [`Position`](https://v2.tauri.app/reference/javascript/positioner/#position) | The [Position](https://v2.tauri.app/reference/javascript/positioner/#position) to move to. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { moveWindow, Position } from '@tauri-apps/plugin-positioner'


await moveWindow(Position.TopRight)
```

#### Since

2.0.0

* * *

### moveWindowConstrained()

```ts
function moveWindowConstrained(to): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L105](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/positioner/guest-js/index.ts#L105)

Moves the `Window` to the given [Position](https://v2.tauri.app/reference/javascript/positioner/#position) using `WindowExt.move_window_constrained()`

This move operation constrains the window to the screen dimensions in case of tray-icon positions.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `to` | [`Position`](https://v2.tauri.app/reference/javascript/positioner/#position) | The (tray) [Position](https://v2.tauri.app/reference/javascript/positioner/#position) to move to. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { moveWindowConstrained, Position } from '@tauri-apps/plugin-positioner'


await moveWindowConstrained(Position.TrayCenter)
```

#### Since

2.1.0
