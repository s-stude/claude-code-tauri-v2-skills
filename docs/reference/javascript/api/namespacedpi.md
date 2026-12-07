# dpi

Source: https://v2.tauri.app/reference/javascript/api/namespacedpi/

Size and position types for working with logical and physical pixels.

Window and webview APIs report sizes and positions in **physical pixels** (actual screen pixels), while most browser APIs and the window creation options use **logical pixels** (physical pixels divided by the monitor scale factor). The classes in this module make the unit explicit and convert between the two.

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const size = await appWindow.innerSize(); // PhysicalSize
const logical = size.toLogical(await appWindow.scaleFactor());
```

They also serialize into the shape `tauri::Size` / `tauri::Position` expect, so they can be passed straight to your own commands, see [`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size) and [`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position).

This package is also accessible with `window.__TAURI__.dpi` when [`app.withGlobalTauri`](https://v2.tauri.app/reference/config/#withglobaltauri) in `tauri.conf.json` is set to `true`.

## Classes

### LogicalPosition

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L311](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L311)

A position represented in logical pixels. For an explanation of what logical pixels are, see description of [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize).

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new LogicalPosition(x, y): LogicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L316](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L316)

###### Parameters

| Parameter | Type |
| --- | --- |
| `x` | `number` |
| `y` | `number` |

###### Returns

[`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition)

##### Constructor

```ts
new LogicalPosition(object): LogicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L317](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L317)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `Logical`: { `x`: `number`; `y`: `number`; }; } |
| `object.Logical` | { `x`: `number`; `y`: `number`; } |
| `object.Logical.x` | `number` |
| `object.Logical.y` | `number` |

###### Returns

[`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition)

##### Constructor

```ts
new LogicalPosition(object): LogicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L318](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L318)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `x`: `number`; `y`: `number`; } |
| `object.x` | `number` |
| `object.y` | `number` |

###### Returns

[`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition)

#### Properties

| Property | Modifier | Type | Default value | Defined in |
| --- | --- | --- | --- | --- |
| `type` | `readonly` | `"Logical"` | `'Logical'` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L312](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L312) |
| `x` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L313](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L313) |
| `y` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L314](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L314) |

#### Methods

##### \_\_TAURI\_TO\_IPC\_KEY\_\_()

```ts
__TAURI_TO_IPC_KEY__(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L381](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L381)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `x` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L383](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L383) |
| `y` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L384](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L384) |

##### round()

```ts
round(): LogicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L377](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L377)

Rounds the coordinates to whole pixels, rounding halves away from zero like Rust’s `LogicalPosition::cast::<i32>()`.

Returns a new [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) and leaves this one unchanged.

###### Returns

[`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition)

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const position = await appWindow.innerPosition(); // PhysicalPosition
const logical = position.toLogical(factor).round();
```

###### Since

2.13.0

##### toJSON()

```ts
toJSON(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L388](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L388)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `x` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L383](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L383) |
| `y` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L384](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L384) |

##### toPhysical()

```ts
toPhysical(scaleFactor): PhysicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L356](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L356)

Converts the logical position to a physical one.

The result can have fractional pixels, see [`PhysicalPosition.round`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#round-2).

###### Parameters

| Parameter | Type |
| --- | --- |
| `scaleFactor` | `number` |

###### Returns

[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)

###### Example

```typescript
import { LogicalPosition } from '@tauri-apps/api/dpi';
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const position = new LogicalPosition(400, 500);
const physical = position.toPhysical(factor);
```

###### Since

2.0.0

* * *

### LogicalSize

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L46](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L46)

A size represented in logical pixels. Logical pixels are scaled according to the window’s DPI scale. Most browser APIs (i.e. `MouseEvent`’s `clientX`) will return logical pixels.

For logical-pixel-based position, see [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition).

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new LogicalSize(width, height): LogicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L51](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L51)

###### Parameters

| Parameter | Type |
| --- | --- |
| `width` | `number` |
| `height` | `number` |

###### Returns

[`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize)

##### Constructor

```ts
new LogicalSize(object): LogicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L52](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L52)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `Logical`: { `height`: `number`; `width`: `number`; }; } |
| `object.Logical` | { `height`: `number`; `width`: `number`; } |
| `object.Logical.height` | `number` |
| `object.Logical.width` | `number` |

###### Returns

[`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize)

##### Constructor

```ts
new LogicalSize(object): LogicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L53](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L53)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `height`: `number`; `width`: `number`; } |
| `object.height` | `number` |
| `object.width` | `number` |

###### Returns

[`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize)

#### Properties

| Property | Modifier | Type | Default value | Defined in |
| --- | --- | --- | --- | --- |
| `height` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L49](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L49) |
| `type` | `readonly` | `"Logical"` | `'Logical'` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L47](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L47) |
| `width` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L48](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L48) |

#### Methods

##### \_\_TAURI\_TO\_IPC\_KEY\_\_()

```ts
__TAURI_TO_IPC_KEY__(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L116](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L116)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `height` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L119](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L119) |
| `width` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L118](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L118) |

##### round()

```ts
round(): LogicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L112](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L112)

Rounds the width and height to whole pixels, rounding halves away from zero like Rust’s `LogicalSize::cast::<u32>()`.

Returns a new [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) and leaves this one unchanged.

###### Returns

[`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize)

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const size = await appWindow.innerSize(); // PhysicalSize
const logical = size.toLogical(factor).round();
```

###### Since

2.13.0

##### toJSON()

```ts
toJSON(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L123](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L123)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `height` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L119](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L119) |
| `width` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L118](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L118) |

##### toPhysical()

```ts
toPhysical(scaleFactor): PhysicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L91](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L91)

Converts the logical size to a physical one.

The result can have fractional pixels, see [`PhysicalSize.round`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#round-3).

###### Parameters

| Parameter | Type |
| --- | --- |
| `scaleFactor` | `number` |

###### Returns

[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)

###### Example

```typescript
import { LogicalSize } from '@tauri-apps/api/dpi';
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const size = new LogicalSize(400, 500);
const physical = size.toPhysical(factor);
```

###### Since

2.0.0

* * *

### PhysicalPosition

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L401](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L401)

A position represented in physical pixels.

For an explanation of what physical pixels are, see description of [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize).

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new PhysicalPosition(x, y): PhysicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L406](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L406)

###### Parameters

| Parameter | Type |
| --- | --- |
| `x` | `number` |
| `y` | `number` |

###### Returns

[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)

##### Constructor

```ts
new PhysicalPosition(object): PhysicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L407](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L407)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `Physical`: { `x`: `number`; `y`: `number`; }; } |
| `object.Physical` | { `x`: `number`; `y`: `number`; } |
| `object.Physical.x` | `number` |
| `object.Physical.y` | `number` |

###### Returns

[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)

##### Constructor

```ts
new PhysicalPosition(object): PhysicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L408](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L408)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `x`: `number`; `y`: `number`; } |
| `object.x` | `number` |
| `object.y` | `number` |

###### Returns

[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)

#### Properties

| Property | Modifier | Type | Default value | Defined in |
| --- | --- | --- | --- | --- |
| `type` | `readonly` | `"Physical"` | `'Physical'` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L402](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L402) |
| `x` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L403](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L403) |
| `y` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L404](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L404) |

#### Methods

##### \_\_TAURI\_TO\_IPC\_KEY\_\_()

```ts
__TAURI_TO_IPC_KEY__(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L472](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L472)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `x` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L474](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L474) |
| `y` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L475](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L475) |

##### round()

```ts
round(): PhysicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L468](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L468)

Rounds the coordinates to whole pixels, rounding halves away from zero like Rust’s `PhysicalPosition::cast::<i32>()`.

Returns a new [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) and leaves this one unchanged.

APIs that take a physical position, such as `Window.setPosition`, only accept whole pixels.

###### Returns

[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)

###### Example

```typescript
import { LogicalPosition } from '@tauri-apps/api/dpi';
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const physical = new LogicalPosition(-101, 84.17).toPhysical(factor).round();
await appWindow.setPosition(physical);
```

###### Since

2.13.0

##### toJSON()

```ts
toJSON(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L479](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L479)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `x` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L474](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L474) |
| `y` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L475](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L475) |

##### toLogical()

```ts
toLogical(scaleFactor): LogicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L444](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L444)

Converts the physical position to a logical one.

###### Parameters

| Parameter | Type |
| --- | --- |
| `scaleFactor` | `number` |

###### Returns

[`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition)

###### Example

```typescript
import { PhysicalPosition } from '@tauri-apps/api/dpi';
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const position = new PhysicalPosition(400, 500);
const logical = position.toLogical(factor);
```

###### Since

2.0.0

* * *

### PhysicalSize

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L140](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L140)

A size represented in physical pixels.

Physical pixels represent actual screen pixels, and are DPI-independent. For high-DPI windows, this means that any point in the window on the screen will have a different position in logical pixels [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize).

For physical-pixel-based position, see [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition).

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new PhysicalSize(width, height): PhysicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L145](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L145)

###### Parameters

| Parameter | Type |
| --- | --- |
| `width` | `number` |
| `height` | `number` |

###### Returns

[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)

##### Constructor

```ts
new PhysicalSize(object): PhysicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L146](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L146)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `Physical`: { `height`: `number`; `width`: `number`; }; } |
| `object.Physical` | { `height`: `number`; `width`: `number`; } |
| `object.Physical.height` | `number` |
| `object.Physical.width` | `number` |

###### Returns

[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)

##### Constructor

```ts
new PhysicalSize(object): PhysicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L147](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L147)

###### Parameters

| Parameter | Type |
| --- | --- |
| `object` | { `height`: `number`; `width`: `number`; } |
| `object.height` | `number` |
| `object.width` | `number` |

###### Returns

[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)

#### Properties

| Property | Modifier | Type | Default value | Defined in |
| --- | --- | --- | --- | --- |
| `height` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L143](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L143) |
| `type` | `readonly` | `"Physical"` | `'Physical'` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L141](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L141) |
| `width` | `public` | `number` | `undefined` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L142](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L142) |

#### Methods

##### \_\_TAURI\_TO\_IPC\_KEY\_\_()

```ts
__TAURI_TO_IPC_KEY__(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L209](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L209)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `height` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L212](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L212) |
| `width` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L211](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L211) |

##### round()

```ts
round(): PhysicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L205](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L205)

Rounds the width and height to whole pixels, rounding halves away from zero like Rust’s `PhysicalSize::cast::<u32>()`.

Returns a new [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) and leaves this one unchanged.

APIs that take a physical size, such as `Window.setSize`, only accept whole pixels.

###### Returns

[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)

###### Example

```typescript
import { LogicalSize } from '@tauri-apps/api/dpi';
import { getCurrentWindow } from '@tauri-apps/api/window';


const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const physical = new LogicalSize(301, 201).toPhysical(factor).round();
await appWindow.setSize(physical);
```

###### Since

2.13.0

##### toJSON()

```ts
toJSON(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L216](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L216)

###### Returns

`object`

| Name | Type | Defined in |
| --- | --- | --- |
| `height` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L212](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L212) |
| `width` | `number` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L211](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L211) |

##### toLogical()

```ts
toLogical(scaleFactor): LogicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L181](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L181)

Converts the physical size to a logical one.

###### Parameters

| Parameter | Type |
| --- | --- |
| `scaleFactor` | `number` |

###### Returns

[`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize)

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const appWindow = getCurrentWindow();
const factor = await appWindow.scaleFactor();
const size = await appWindow.innerSize(); // PhysicalSize
const logical = size.toLogical(factor);
```

###### Since

2.0.0

* * *

### Position

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L516](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L516)

A position represented either in physical or in logical pixels.

This type is basically a union type of [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) and [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) but comes in handy when using `tauri::Position` in Rust as an argument to a command, as this class automatically serializes into a valid format so it can be deserialized correctly into `tauri::Position`

So instead of

```typescript
import { invoke } from '@tauri-apps/api/core';
import { LogicalPosition, PhysicalPosition } from '@tauri-apps/api/dpi';


const position: LogicalPosition | PhysicalPosition = someFunction(); // where someFunction returns either LogicalPosition or PhysicalPosition
const validPosition = position instanceof LogicalPosition
  ? { Logical: { x: position.x, y: position.y } }
  : { Physical: { x: position.x, y: position.y } }
await invoke("do_something_with_position", { position: validPosition });
```

You can just use [`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position)

```typescript
import { invoke } from '@tauri-apps/api/core';
import { LogicalPosition, PhysicalPosition, Position } from '@tauri-apps/api/dpi';


const position: LogicalPosition | PhysicalPosition = someFunction(); // where someFunction returns either LogicalPosition or PhysicalPosition
const validPosition = new Position(position);
await invoke("do_something_with_position", { position: validPosition });
```

#### Since

2.1.0

#### Constructors

##### Constructor

```ts
new Position(position): Position;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L519](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L519)

###### Parameters

| Parameter | Type |
| --- | --- |
| `position` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) |

###### Returns

[`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position)

#### Properties

| Property | Type | Defined in |
| --- | --- | --- |
| `position` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L517](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L517) |

#### Methods

##### \_\_TAURI\_TO\_IPC\_KEY\_\_()

```ts
__TAURI_TO_IPC_KEY__(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L553](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L553)

###### Returns

`object`

##### toJSON()

```ts
toJSON(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L562](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L562)

###### Returns

`object`

##### toLogical()

```ts
toLogical(scaleFactor): LogicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L532](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L532)

Converts the wrapped position to a logical one.

Returns the inner value untouched when it already is a [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `scaleFactor` | `number` | The monitor scale factor, e.g. `await appWindow.scaleFactor()`. |

###### Returns

[`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition)

###### Since

2.1.0

##### toPhysical()

```ts
toPhysical(scaleFactor): PhysicalPosition;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L547)

Converts the wrapped position to a physical one.

Returns the inner value untouched when it already is a [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `scaleFactor` | `number` | The monitor scale factor, e.g. `await appWindow.scaleFactor()`. |

###### Returns

[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)

###### Since

2.1.0

* * *

### Size

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L253](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L253)

A size represented either in physical or in logical pixels.

This type is basically a union type of [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) and [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) but comes in handy when using `tauri::Size` in Rust as an argument to a command, as this class automatically serializes into a valid format so it can be deserialized correctly into `tauri::Size`

So instead of

```typescript
import { invoke } from '@tauri-apps/api/core';
import { LogicalSize, PhysicalSize } from '@tauri-apps/api/dpi';


const size: LogicalSize | PhysicalSize = someFunction(); // where someFunction returns either LogicalSize or PhysicalSize
const validSize = size instanceof LogicalSize
  ? { Logical: { width: size.width, height: size.height } }
  : { Physical: { width: size.width, height: size.height } }
await invoke("do_something_with_size", { size: validSize });
```

You can just use [`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size)

```typescript
import { invoke } from '@tauri-apps/api/core';
import { LogicalSize, PhysicalSize, Size } from '@tauri-apps/api/dpi';


const size: LogicalSize | PhysicalSize = someFunction(); // where someFunction returns either LogicalSize or PhysicalSize
const validSize = new Size(size);
await invoke("do_something_with_size", { size: validSize });
```

#### Since

2.1.0

#### Constructors

##### Constructor

```ts
new Size(size): Size;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L256](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L256)

###### Parameters

| Parameter | Type |
| --- | --- |
| `size` | \| [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) \| [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) |

###### Returns

[`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size)

#### Properties

| Property | Type | Defined in |
| --- | --- | --- |
| `size` | \| [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) \| [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L254](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L254) |

#### Methods

##### \_\_TAURI\_TO\_IPC\_KEY\_\_()

```ts
__TAURI_TO_IPC_KEY__(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L290](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L290)

###### Returns

`object`

##### toJSON()

```ts
toJSON(): object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L299](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L299)

###### Returns

`object`

##### toLogical()

```ts
toLogical(scaleFactor): LogicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L269](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L269)

Converts the wrapped size to a logical one.

Returns the inner value untouched when it already is a [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `scaleFactor` | `number` | The monitor scale factor, e.g. `await appWindow.scaleFactor()`. |

###### Returns

[`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize)

###### Since

2.1.0

##### toPhysical()

```ts
toPhysical(scaleFactor): PhysicalSize;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L284](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/dpi.ts#L284)

Converts the wrapped size to a physical one.

Returns the inner value untouched when it already is a [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `scaleFactor` | `number` | The monitor scale factor, e.g. `await appWindow.scaleFactor()`. |

###### Returns

[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)

###### Since

2.1.0
