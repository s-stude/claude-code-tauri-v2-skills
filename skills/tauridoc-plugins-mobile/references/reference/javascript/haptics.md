# @tauri-apps/plugin-haptics

Source: https://v2.tauri.app/reference/javascript/haptics/

Trigger haptic feedback on Android and iOS.

## Type Aliases

### ImpactFeedbackStyle

```ts
type ImpactFeedbackStyle = "light" | "medium" | "heavy" | "soft" | "rigid";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/bindings.ts#L82](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/bindings.ts#L82)

The style of an impact-feedback haptic.

On iOS this maps directly to a `UIImpactFeedbackGenerator.FeedbackStyle` case. On Android, which has no equivalent system API, each style instead plays a distinct vibration waveform of increasing intensity. Has no effect on desktop platforms. Defaults to `Medium`.

* * *

### NotificationFeedbackType

```ts
type NotificationFeedbackType = "success" | "warning" | "error";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/bindings.ts#L95](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/bindings.ts#L95)

The type of notification feedback, indicating the outcome of a task or action.

On iOS this maps directly to a `UINotificationFeedbackGenerator.FeedbackType` case. On Android, which has no equivalent system API, each type instead plays a distinct vibration waveform. Has no effect on desktop platforms. Defaults to `Success`.

## Functions

### impactFeedback()

```ts
function impactFeedback(style): Promise<Result<null, never>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L55](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L55)

Triggers an impact-feedback haptic, indicating a collision between user interface elements.

On iOS this maps to a `UIImpactFeedbackGenerator` of the given style. On Android, which has no equivalent system API, each style plays a distinct vibration waveform. Has no effect on desktop platforms.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | [`ImpactFeedbackStyle`](https://v2.tauri.app/reference/javascript/haptics/#impactfeedbackstyle) | The style of the impact. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`Result`<`null`, `never`\>>

A promise resolving to the Result of the operation.

#### Example

```typescript
import { impactFeedback } from '@tauri-apps/plugin-haptics'
await impactFeedback('medium')
```

#### Since

2.0.0

* * *

### notificationFeedback()

```ts
function notificationFeedback(type): Promise<Result<null, never>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L78](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L78)

Triggers a notification-feedback haptic, indicating the outcome of a task or action.

On iOS this maps to a `UINotificationFeedbackGenerator` of the given type. On Android, which has no equivalent system API, each type plays a distinct vibration waveform. Has no effect on desktop platforms.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | [`NotificationFeedbackType`](https://v2.tauri.app/reference/javascript/haptics/#notificationfeedbacktype) | The outcome to convey. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`Result`<`null`, `never`\>>

A promise resolving to the Result of the operation.

#### Example

```typescript
import { notificationFeedback } from '@tauri-apps/plugin-haptics'
await notificationFeedback('success')
```

#### Since

2.0.0

* * *

### selectionFeedback()

```ts
function selectionFeedback(): Promise<Result<null, never>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L98](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L98)

Triggers a haptic indicating that a selection changed, e.g. the value of a picker control.

Has no effect on desktop platforms.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`Result`<`null`, `never`\>>

A promise resolving to the Result of the operation.

#### Example

```typescript
import { selectionFeedback } from '@tauri-apps/plugin-haptics'
await selectionFeedback()
```

#### Since

2.0.0

* * *

### vibrate()

```ts
function vibrate(duration): Promise<Result<null, never>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L34](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/haptics/guest-js/index.ts#L34)

Triggers a vibration for `duration` milliseconds.

Has no effect on desktop platforms.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `duration` | `number` | Duration of the vibration, in milliseconds. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`Result`<`null`, `never`\>>

A promise resolving to the Result of the operation.

#### Example

```typescript
import { vibrate } from '@tauri-apps/plugin-haptics'
await vibrate(300)
```

#### Since

2.0.0
