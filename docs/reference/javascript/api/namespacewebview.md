# webview

Source: https://v2.tauri.app/reference/javascript/api/namespacewebview/

Provides APIs to create webviews, communicate with other webviews and manipulate the current webview.

#### Webview events

Events can be listened to using [Webview.listen](https://v2.tauri.app/reference/javascript/api/namespacewebview/#listen):

```typescript
import { getCurrentWebview } from "@tauri-apps/api/webview";
getCurrentWebview().listen("my-webview-event", ({ event, payload }) => { });
```

#### The `unstable` Cargo feature

Creating _child webviews_ — several webviews inside one window, via [\`new Webview(…)\`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview) — is an unstable API. It requires the `unstable` feature of the `tauri` crate:

```toml
[dependencies]
tauri = { version = "2", features = ["unstable"] }
```

Without it the `plugin:webview|create_webview` command returns an “unstable feature not supported” error. Everything else in this module — [getCurrentWebview](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getcurrentwebview), [getAllWebviews](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getallwebviews) and the methods of an existing webview — works without the feature, and so does [\`new WebviewWindow(…)\`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow), which creates a window with a single webview.

This package is also accessible with `window.__TAURI__.webview` when [`app.withGlobalTauri`](https://v2.tauri.app/reference/config/#withglobaltauri) in `tauri.conf.json` is set to `true`.

## Remarks

`core:webview:default` only enables the getters (`allow-get-all-webviews`, `allow-webview-position`, `allow-webview-size` and `allow-internal-toggle-devtools`). Every other method documents the permission it needs, which you must add to a capability yourself.

## Classes

### Webview

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L207](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L207)

Create new webview or get a handle to an existing one.

Webviews are identified by a _label_ a unique identifier that can be used to reference it later. It may only contain alphanumeric characters `a-zA-Z` plus the following special characters `-`, `/`, `:` and `_`.

#### Requires the `unstable` Cargo feature

Creating a webview with `new Webview(...)` adds a _child webview_ to an existing window, which is an unstable API gated behind the `unstable` feature of the `tauri` crate:

```toml
[dependencies]
tauri = { version = "2", features = ["unstable"] }
```

Without it the call rejects with an “unstable feature not supported” error. Getting a handle to an existing webview (`Webview.getByLabel`, [getCurrentWebview](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getcurrentwebview), [getAllWebviews](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getallwebviews)) and every method on this class work without the feature. To create a window that hosts a single webview, use [WebviewWindow](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) instead, which is stable.

#### Example

```typescript
import { Window } from "@tauri-apps/api/window"
import { Webview } from "@tauri-apps/api/webview"


const appWindow = new Window('uniqueLabel');


appWindow.once('tauri://created', async function () {
  // `new Webview` Should be called after the window is successfully created,
  // or webview may not be attached to the window since window is not created yet.


  // loading embedded asset:
  const webview = new Webview(appWindow, 'theUniqueLabel', {
    url: 'path/to/page.html',


    // create a webview with specific logical position and size
    x: 0,
    y: 0,
    width: 800,
    height: 600,
  });
  // alternatively, load a remote URL:
  const webview = new Webview(appWindow, 'theUniqueLabel', {
    url: 'https://github.com/tauri-apps/tauri',


    // create a webview with specific logical position and size
    x: 0,
    y: 0,
    width: 800,
    height: 600,
  });


  webview.once('tauri://created', function () {
    // webview successfully created
  });
  webview.once('tauri://error', function (e) {
    // an error happened creating the webview
  });


  // emit an event to the backend
  await webview.emit("some-event", "data");
  // listen to an event from the backend
  const unlisten = await webview.listen("event-name", e => { });
  unlisten();
});
```

#### Since

2.0.0

#### Extended by

-   [`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow)

#### Constructors

##### Constructor

```ts
new Webview(
   window,
   label,
   options
): Webview;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L255](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L255)

Creates a new Webview.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `window` | [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) | the window to add this webview to. |
| `label` | `string` | The unique webview label. Must be alphanumeric: `a-zA-Z-/:_`. |
| `options` | [`WebviewOptions`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webviewoptions) | The webview configuration, see [WebviewOptions](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webviewoptions). |

###### Returns

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview)

The [Webview](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview) instance to communicate with the webview.

###### Example

```typescript
import { Window } from '@tauri-apps/api/window'
import { Webview } from '@tauri-apps/api/webview'
const appWindow = new Window('my-label')


appWindow.once('tauri://created', async function() {
  const webview = new Webview(appWindow, 'my-label', {
    url: 'https://github.com/tauri-apps/tauri',


    // create a webview with specific logical position and size
    x: 0,
    y: 0,
    width: 800,
    height: 600,
  });


  webview.once('tauri://created', function () {
    // webview successfully created
  });
  webview.once('tauri://error', function (e) {
    // an error happened creating the webview
  });
});
```

###### Remarks

Requires the `unstable` Cargo feature on the `tauri` crate (`tauri = { version = "2", features = ["unstable"] }`), otherwise the call rejects with an “unstable feature not supported” error. It also requires the `core:webview:allow-create-webview` permission, which is not included in `core:webview:default`.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `label` | `string` | The webview label. It is a unique identifier for the webview, can be used to reference it later. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L209](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L209) |
| `listeners` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`any`\>\[\]> | Local event listeners. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L214](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L214) |
| `window` | [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) | The window hosting this webview. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L211](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L211) |

#### Methods

##### clearAllBrowsingData()

```ts
clearAllBrowsingData(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L703](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L703)

Clears all browsing data for this webview: cookies, localStorage, IndexedDB, caches and any other data the webview stores for the loaded origins.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().clearAllBrowsingData();
```

###### Remarks

Requires the `core:webview:allow-clear-all-browsing-data` permission (not included in `core:webview:default`).

##### close()

```ts
close(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L517](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L517)

Closes the webview.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().close();
```

###### Remarks

Requires the `core:webview:allow-webview-close` permission (not included in `core:webview:default`).

##### emit()

```ts
emit<T>(event, payload?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L397](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L397)

Emits an event to all [targets](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget).

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | `string` | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `payload?` | `T` | Event payload. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().emit('webview-loaded', { loggedIn: true, token: 'authToken' });
```

##### emitTo()

```ts
emitTo<T>(
   target,
   event,
   payload?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L425](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L425)

Emits an event to all [targets](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget) matching the given target.

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | \| `string` \| [`EventTarget`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget) | Label of the target Window/Webview/WebviewWindow or raw [EventTarget](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget) object. |
| `event` | `string` | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `payload?` | `T` | Event payload. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().emitTo('main', 'webview-loaded', { loggedIn: true, token: 'authToken' });
```

##### hide()

```ts
hide(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L622](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L622)

Hide the webview.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().hide();
```

###### Remarks

Requires the `core:webview:allow-webview-hide` permission (not included in `core:webview:default`).

##### listen()

```ts
listen<T>(event, handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L331](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L331)

Listen to an emitted event on this webview.

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | [`EventName`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventname) | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`T`\> | Event handler. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
const unlisten = await getCurrentWebview().listen<string>('state-changed', (event) => {
  console.log(`Got payload: ${event.payload}`);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this webview is destroyed, so you do not need to unlisten just because the webview is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

##### once()

```ts
once<T>(event, handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L369](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L369)

Listen to an emitted event on this webview only once.

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | [`EventName`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventname) | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`T`\> | Event handler. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
const unlisten = await getCurrentWebview().once<null>('initialized', (event) => {
  console.log(`Webview initialized!`);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener removes itself after the first event and is also removed automatically when this webview is destroyed. Do call the returned function if the listener’s own scope ends before the event arrives.

##### onDragDropEvent()

```ts
onDragDropEvent(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L773](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L773)

Listen to a file drop event. The listener is triggered when the user hovers the selected files on the webview, drops the files or cancels the operation.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<[`DragDropEvent`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#dragdropevent)\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWebview } from "@tauri-apps/api/webview";
const unlisten = await getCurrentWebview().onDragDropEvent((event) => {
 if (event.payload.type === 'over') {
   console.log('User hovering', event.payload.position);
 } else if (event.payload.type === 'drop') {
   console.log('User dropped', event.payload.paths);
 } else {
   console.log('File drop cancelled');
 }
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

When the debugger panel is open, the drop position of this event may be inaccurate due to a known limitation. To retrieve the correct drop position, please detach the debugger.

###### Remarks

The listeners are removed automatically when this webview is destroyed. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

##### position()

```ts
position(): Promise<PhysicalPosition>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L473](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L473)

The position of the top-left hand corner of the webview’s client area relative to the top-left hand corner of the desktop.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)\>

The webview’s position, in physical pixels.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
const position = await getCurrentWebview().position();
```

###### Remarks

Uses the `core:webview:allow-webview-position` permission, which is part of `core:webview:default`.

##### reparent()

```ts
reparent(window): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L682](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L682)

Moves this webview to the window with the given label.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `window` | \| `string` \| [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) \| [`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) | The target window, or its label. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().reparent('other-window');
```

###### Remarks

Requires the `core:webview:allow-reparent` permission (not included in `core:webview:default`).

##### setAutoResize()

```ts
setAutoResize(autoResize): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L602](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L602)

Sets whether the webview should automatically grow and shrink its size and position when the parent window resizes.

###### Parameters

| Parameter | Type |
| --- | --- |
| `autoResize` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().setAutoResize(true);
```

###### Remarks

Requires the `core:webview:allow-set-webview-auto-resize` permission (not included in `core:webview:default`).

##### setBackgroundColor()

```ts
setBackgroundColor(color): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L733](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L733)

Specify the webview background color.

Platform-specific:

-   **macOS / iOS**: Not implemented.
-   **Windows**:
    -   On Windows 7, transparency is not supported and the alpha value will be ignored.
    -   On Windows higher than 7: translucent colors are not supported so any alpha value other than `0` will be replaced by `255`

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `color` | [`Color`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color) \| `null` | The new background color, or `null` to reset it. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().setBackgroundColor('#2f2f2f');
// or with an RGBA tuple, or `null` to restore the default background
await getCurrentWebview().setBackgroundColor([47, 47, 47, 255]);
```

###### Remarks

Requires the `core:webview:allow-set-webview-background-color` permission (not included in `core:webview:default`).

###### Since

2.1.0

##### setFocus()

```ts
setFocus(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L583](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L583)

Bring the webview to front and focus.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().setFocus();
```

###### Remarks

Requires the `core:webview:allow-set-webview-focus` permission (not included in `core:webview:default`).

##### setPosition()

```ts
setPosition(position): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L561](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L561)

Sets the webview position.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) \| [`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position) | The new position, in logical or physical pixels, relative to the top-left corner of the hosting window. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
import { LogicalPosition } from '@tauri-apps/api/dpi';
await getCurrentWebview().setPosition(new LogicalPosition(600, 500));
```

###### Remarks

Requires the `core:webview:allow-set-webview-position` permission (not included in `core:webview:default`).

##### setSize()

```ts
setSize(size): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L538](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L538)

Resizes the webview.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | \| [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) \| [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) \| [`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size) | The logical or physical size. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
import { LogicalSize } from '@tauri-apps/api/dpi';
await getCurrentWebview().setSize(new LogicalSize(600, 500));
```

###### Remarks

Requires the `core:webview:allow-set-webview-size` permission (not included in `core:webview:default`).

##### setZoom()

```ts
setZoom(scaleFactor): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L661](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L661)

Set webview zoom level.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `scaleFactor` | `number` | The zoom level, where `1` is 100%. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().setZoom(1.5);
```

###### Remarks

Requires the `core:webview:allow-set-webview-zoom` permission (not included in `core:webview:default`).

##### show()

```ts
show(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L641](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L641)

Show the webview.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().show();
```

###### Remarks

Requires the `core:webview:allow-webview-show` permission (not included in `core:webview:default`).

##### size()

```ts
size(): Promise<PhysicalSize>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L493](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L493)

The physical size of the webview’s client area. The client area is the content of the webview, excluding the title bar and borders.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)\>

The webview’s size, in physical pixels.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
const size = await getCurrentWebview().size();
```

###### Remarks

Uses the `core:webview:allow-webview-size` permission, which is part of `core:webview:default`.

##### getAll()

```ts
static getAll(): Promise<Webview[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L304](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L304)

Gets a list of instances of `Webview` for all available webviews.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview)\[\]>

##### getByLabel()

```ts
static getByLabel(label): Promise<Webview | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L290](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L290)

Gets the Webview for the webview associated with the given label.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | The webview label. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview) | `null`\>

The Webview instance to communicate with the webview or null if the webview doesn’t exist.

###### Example

```typescript
import { Webview } from '@tauri-apps/api/webview';
const mainWebview = Webview.getByLabel('main');
```

##### getCurrent()

```ts
static getCurrent(): Webview;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L297](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L297)

Get an instance of `Webview` for the current webview.

###### Returns

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview)

## Interfaces

### WebviewOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L842](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L842)

Configuration for the webview to create.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `acceptFirstMouse?` | `boolean` | Whether clicking an inactive webview also clicks through to the webview on macOS. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L880](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L880) |
| `allowLinkPreview?` | `boolean` | on macOS and iOS there is a link preview on long pressing links, this is enabled by default. see [https://docs.rs/objc2-web-kit/latest/objc2\_web\_kit/struct.WKWebView.html#method.allowsLinkPreview](https://docs.rs/objc2-web-kit/latest/objc2_web_kit/struct.WKWebView.html#method.allowsLinkPreview) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L984](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L984) |
| `backgroundColor?` | [`Color`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color) | Set the window and webview background color. Platform-specific: - **macOS / iOS**: Not implemented. - **Windows**: - On Windows 7, alpha channel is ignored. - On Windows 8 and newer, if alpha channel is not `0`, it will be ignored. **Since** 2.1.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L956](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L956) |
| `backgroundThrottling?` | [`BackgroundThrottlingPolicy`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#backgroundthrottlingpolicy) | Change the default background throttling behaviour. By default, browsers use a suspend policy that will throttle timers and even unload the whole tab (view) to free resources after roughly 5 minutes when a view became minimized or hidden. This will pause all tasks until the documents visibility state changes back from hidden to visible by bringing the view back to the foreground. ## Platform-specific - **Linux / Windows / Android**: Unsupported. Workarounds like a pending WebLock transaction might suffice. - **iOS**: Supported since version 17.0+. - **macOS**: Supported since version 14.0+. see [https://github.com/tauri-apps/tauri/issues/5250#issuecomment-2569380578](https://github.com/tauri-apps/tauri/issues/5250#issuecomment-2569380578) **Since** 2.3.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L975](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L975) |
| `dataDirectory?` | `string` | Set a custom path for the webview’s data directory (localStorage, cache, etc.) **relative to `localDataDir()`/${label}**. For security reasons, paths outside of that location can only be configured on the Rust side. Platform-specific: - **Windows**: WebViews with different values for settings like `additionalBrowserArgs`, `browserExtensionsEnabled` or `scrollBarStyle` must have different data directories. - **macOS / iOS**: Unsupported, use `profileIdentifier` instead. - **Android**: Unsupported. **Since** 2.9.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1004](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1004) |
| ~`dataStoreIdentifier?`~ | `number`\[\] | Initialize the WebView with a custom data store identifier. This can be seen as a replacement for `dataDirectory` which is unavailable in WKWebView. See [https://developer.apple.com/documentation/webkit/wkwebsitedatastore/init(foridentifier:)?language=objc](https://developer.apple.com/documentation/webkit/wkwebsitedatastore/init\(foridentifier:\)?language=objc) The array must contain 16 u8 numbers. Platform-specific: - **macOS / iOS**: Available on macOS >= 14 and iOS >= 17 - **Windows / Linux / Android**: Unsupported. **Since** 2.9.0 **Deprecated** since 2.13.0. Use [`WebviewOptions.profileIdentifier`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#profileidentifier) instead, which is also supported on Windows. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1019](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1019) |
| `devtools?` | `boolean` | Whether web inspector, which is usually called browser devtools, is enabled or not. Enabled by default. This API works in **debug** builds, but requires `devtools` feature flag to enable it in **release** builds. Platform-specific - macOS: This will call private functions on **macOS**. - Android: Open `chrome://inspect/#devices` in Chrome to get the devtools window. Wry’s `WebView` devtools API isn’t supported on Android. - iOS: Open Safari > Develop > \[Your Device Name\] > \[Your WebView\] to get the devtools window. **Since** 2.1.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L943](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L943) |
| `disableInputAccessoryView?` | `boolean` | Allows disabling the input accessory view on iOS. The accessory view is the view that appears above the keyboard when a text input element is focused. It usually displays a view with “Done”, “Next” buttons. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L991](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L991) |
| `dragDropEnabled?` | `boolean` | Whether the drag and drop is enabled or not on the webview. By default it is enabled. Disabling it is required to use HTML5 drag and drop on the frontend on Windows. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L876](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L876) |
| `focus?` | `boolean` | Whether the webview should have focus or not **Since** 2.1.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L870](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L870) |
| `generalAutofillEnabled?` | `boolean` | Controls the WebView’s browser-level general autofill behavior. **This option does not disable password or credit card autofill.** When set to `false`, the WebView will not automatically populate general form fields using previously stored data such as addresses or contact information. If not specified, this is `true` by default. ## Platform-specific - **Windows**: Supported. WebView2’s autofill feature (called “Suggestions”) may not honor `autocomplete="off"` on input elements in some cases. - **Linux / Android / iOS / macOS**: Unsupported and performs no operation. **Since** 2.11.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1074](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1074) |
| `height` | `number` | The initial height in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L858](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L858) |
| `incognito?` | `boolean` | Whether or not the webview should be launched in incognito mode. Platform-specific - **Android:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L892](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L892) |
| `javascriptDisabled?` | `boolean` | Whether we should disable JavaScript code execution on the webview or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L979](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L979) |
| `onNewWindow?` | [`OnNewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#onnewwindow-1) | Action to perform when a new window is requested to be created. ‘allowDefault’ lets the webview open the URL using the native implementation. ‘allowTauriWindow’ creates a Tauri window to load the URL. Additionally you can provide a list of filters to only allow URLs matching certain patterns. Each entry is a glob pattern such as `https://*.tauri.app/**`, where `*` does not match `/` and `**` matches any number of path segments. A pattern without a path such as `https://tauri.app` matches any path on that origin. The full \[pattern spec\]([https://developer.mozilla.org/en-US/docs/Web/API/URLPattern\|URL](https://developer.mozilla.org/en-US/docs/Web/API/URLPattern%7CURL) | URL) is used instead when the `url-pattern` Cargo feature is enabled. A new window is requested to be opened by the \[API\]([https://developer.mozilla.org/en-US/docs/Web/API/Window/open\|window.open](https://developer.mozilla.org/en-US/docs/Web/API/Window/open%7Cwindow.open) |
| `profileIdentifier?` | `number`\[\] | Isolates the webview’s browsing data (cookies, local storage, IndexedDB, cache, etc.) in a profile identified by the given 16 bytes, usually a UUID. Webviews using the same identifier share their browsing data, while webviews using different identifiers are fully isolated from each other. The array must contain 16 u8 numbers. Platform-specific: - **macOS / iOS**: Uses a [`WKWebsiteDataStore`](https://developer.apple.com/documentation/webkit/wkwebsitedatastore/init\(foridentifier:\)) created with this identifier. Available on macOS >= 14 and iOS >= 17. - **Windows**: Uses a [WebView2 profile](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/multi-profile-support) named after the lowercase hex representation of the identifier, stored inside the data directory. Requires WebView2 Runtime 101+, older runtimes ignore this option. - **Linux / Android**: Unsupported. **Since** 2.13.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1040](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1040) |
| `proxyUrl?` | `string` | The proxy URL for the WebView for all network requests. Must be either a `http://` or a `socks5://` URL. Platform-specific - **macOS**: Requires the `macos-proxy` feature flag and only compiles for macOS 14+. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L902](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L902) |
| `scrollBarStyle?` | [`ScrollBarStyle`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#scrollbarstyle) | Specifies the native scrollbar style to use with the webview. CSS styles that modify the scrollbar are applied on top of the native appearance configured here. Defaults to `default`, which is the browser default. ## Platform-specific - **Windows**: - `fluentOverlay` requires WebView2 Runtime version 125.0.2535.41 or higher, and does nothing on older versions. - This option must be given the same value for all webviews. - **Linux / Android / iOS / macOS**: Unsupported. Only supports `Default` and performs no operation. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1055](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1055) |
| `transparent?` | `boolean` | Whether the webview is transparent or not. On Windows, using `noRedirectionBitmap` can help avoid a white flash when creating a transparent window. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L864](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L864) |
| `url?` | `string` | Remote URL or local file path to open. - URL such as `https://github.com/tauri-apps` is opened directly on a Tauri webview. - data: URL such as `data:text/html,<html>...` is only supported with the `webview-data-url` Cargo feature for the `tauri` dependency. - local file path or route such as `/path/to/page.html` or `/users` is appended to the application URL (the devServer URL on development, or `tauri://localhost/` and `https://tauri.localhost/` on production). | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L850](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L850) |
| `useHttpsScheme?` | `boolean` | Sets whether the custom protocols should use `https://<scheme>.localhost` instead of the default `http://<scheme>.localhost` on Windows and Android. Defaults to `false`. #### Note Using a `https` scheme will NOT allow mixed content when trying to fetch `http` endpoints and therefore will not match the behavior of the `<scheme>://localhost` protocols used on macOS and Linux. #### Warning Changing this value between releases will change the IndexedDB, cookies and localstorage location and your app will not be able to access them. **Since** 2.1.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L929](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L929) |
| `userAgent?` | `string` | The user agent for the webview. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L884](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L884) |
| `width` | `number` | The initial width in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L856](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L856) |
| `x` | `number` | The initial horizontal position in logical pixels, relative to the window’s top-left corner. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L852](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L852) |
| `y` | `number` | The initial vertical position in logical pixels, relative to the window’s top-left corner. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L854](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L854) |
| `zoomHotkeysEnabled?` | `boolean` | Whether page zooming by hotkeys is enabled Platform-specific: - **Windows**: Controls WebView2’s [`IsZoomControlEnabled`](https://learn.microsoft.com/en-us/microsoft-edge/webview2/reference/winrt/microsoft_web_webview2_core/corewebview2settings?view=webview2-winrt-1.0.2420.47#iszoomcontrolenabled) setting. - **MacOS / Linux**: Injects a polyfill that zooms in and out with `ctrl/command` + `-/=`, 20% in each step, ranging from 20% to 1000%. Requires `webview:allow-set-webview-zoom` permission - **Android / iOS**: Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L914](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L914) |

## Type Aliases

### Color

```ts
type Color =
  | [number, number, number]
  | [number, number, number, number]
  | {
  alpha: number;
  blue: number;
  green: number;
  red: number;
}
  | string;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2581](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2581)

An RGBA color. Each value has minimum of 0 and maximum of 255.

It can be either a string `#ffffff`, an array of 3 or 4 elements or an object.

#### Since

2.0.0

* * *

### DragDropEvent

```ts
type DragDropEvent =
  | {
  paths: string[];
  position: PhysicalPosition;
  type: "enter";
}
  | {
  position: PhysicalPosition;
  type: "over";
}
  | {
  paths: string[];
  position: PhysicalPosition;
  type: "drop";
}
  | {
  type: "leave";
};
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L77](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L77)

The payload of a drag and drop event, see [Webview.onDragDropEvent](https://v2.tauri.app/reference/javascript/api/namespacewebview/#ondragdropevent).

-   `enter`: the user dragged files over the webview; `paths` holds the dragged files.
-   `over`: the cursor moved while dragging; only `position` changes.
-   `drop`: the files were dropped; `paths` holds the dropped files.
-   `leave`: the drag left the webview or was cancelled.

Positions are in physical pixels, relative to the webview’s top-left corner.

* * *

### OnNewWindow

```ts
type OnNewWindow =
  | "allowDefault"
  | "allowTauriWindow"
  | "deny"
  | {
  action: "allowDefault";
  urls?: string[];
}
  | {
  action: "allowTauriWindow";
  urls?: string[];
}
  | {
  action: "deny";
};
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1098](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L1098)

## Functions

### getAllWebviews()

```ts
function getAllWebviews(): Promise<Webview[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L107](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L107)

Gets a list of instances of `Webview` for all available webviews.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview)\[\]>

#### Remarks

Uses the `core:webview:allow-get-all-webviews` permission, which is part of `core:webview:default`.

#### Since

2.0.0

* * *

### getCurrentWebview()

```ts
function getCurrentWebview(): Webview;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L88](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L88)

Get an instance of `Webview` for the current webview.

#### Returns

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview)

#### Since

2.0.0
