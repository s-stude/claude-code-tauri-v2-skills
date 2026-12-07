# @tauri-apps/plugin-notification

Source: https://v2.tauri.app/reference/javascript/notification/

Send toast notifications (brief auto-expiring OS window element) to your user. Can also be used with the Notification Web API.

## Enumerations

### Importance

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L564](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L564)

How much the notifications of a [Channel](https://v2.tauri.app/reference/javascript/notification/#channel) interrupt the user.

It maps to the Android `NotificationManager.IMPORTANCE_*` constants and is only used on Android.

#### Enumeration Members

##### Default

```ts
Default: 3;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L582](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L582)

The notifications are shown and make a sound.

This is the value used when the channel does not define an importance.

##### High

```ts
High: 4;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L586](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L586)

The notifications are shown, make a sound and pop up as a heads-up notification.

##### Low

```ts
Low: 2;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L576](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L576)

The notifications are shown without a sound.

##### Min

```ts
Min: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L572](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L572)

The notifications are only shown in the shade, below the fold, without a status bar icon.

##### None

```ts
None: 0;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L568](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L568)

The notifications are not shown.

* * *

### ScheduleEvery

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L213](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L213)

The unit of the repeating interval used by [Schedule.every](https://v2.tauri.app/reference/javascript/notification/#every-1).

#### Enumeration Members

##### Day

```ts
Day: "day";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L237](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L237)

The notification repeats every day.

##### Hour

```ts
Hour: "hour";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L241](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L241)

The notification repeats every hour.

##### Minute

```ts
Minute: "minute";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L245](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L245)

The notification repeats every minute.

##### Month

```ts
Month: "month";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L225](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L225)

The notification repeats every month.

On Android a month is approximated as 30 days.

##### Second

```ts
Second: "second";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L251](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L251)

The notification repeats every second.

Not supported on iOS, where repeating triggers must be at least a minute apart.

##### TwoWeeks

```ts
TwoWeeks: "twoWeeks";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L229](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L229)

The notification repeats every two weeks.

##### Week

```ts
Week: "week";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L233](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L233)

The notification repeats every week.

##### Year

```ts
Year: "year";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L219](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L219)

The notification repeats every year.

On Android a year is approximated as 52 weeks.

* * *

### Visibility

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L594](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L594)

How much of a notification is shown on the lock screen.

It maps to the Android `Notification.VISIBILITY_*` constants and is only used on Android.

#### Enumeration Members

##### Private

```ts
Private: 0;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L604](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L604)

The notification is shown on the lock screen with its sensitive content hidden.

This is the value used when the channel does not define a visibility.

##### Public

```ts
Public: 1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L608](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L608)

The notification is shown in full on the lock screen.

##### Secret

```ts
Secret: -1;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L598](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L598)

The notification is not shown on the lock screen at all.

## Classes

### Schedule

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L263](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L263)

Defines when a scheduled notification is delivered.

Build one with the static [Schedule.at](https://v2.tauri.app/reference/javascript/notification/#at-1), [Schedule.interval](https://v2.tauri.app/reference/javascript/notification/#interval-1) and [Schedule.every](https://v2.tauri.app/reference/javascript/notification/#every-1) helpers, then pass it to the `schedule` option of a notification. Scheduling is only supported on mobile; desktop notifications are always shown immediately.

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new Schedule(): Schedule;
```

###### Returns

[`Schedule`](https://v2.tauri.app/reference/javascript/notification/#schedule)

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `at` | \| { `allowWhileIdle`: `boolean`; `date`: [`Date`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date); `repeating`: `boolean`; } \| `undefined` | Set when the notification fires at a fixed date and time. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L267](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L267) |
| `every` | \| { `allowWhileIdle`: `boolean`; `count`: `number`; `interval`: [`ScheduleEvery`](https://v2.tauri.app/reference/javascript/notification/#scheduleevery); } \| `undefined` | Set when the notification repeats on a fixed interval. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L288](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L288) |
| `interval` | \| { `allowWhileIdle`: `boolean`; `interval`: [`ScheduleInterval`](https://v2.tauri.app/reference/javascript/notification/#scheduleinterval-2); } \| `undefined` | Set when the notification fires whenever the current date matches the given fields. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L278](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L278) |

#### Methods

##### at()

```ts
static at(
   date,
   repeating?,
   allowWhileIdle?
): Schedule;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L312](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L312)

Creates a schedule that fires the notification at the given date and time.

###### Parameters

| Parameter | Type | Default value | Description |
| --- | --- | --- | --- |
| `date` | [`Date`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Date) | `undefined` | The date and time the notification fires at. It must be in the future. |
| `repeating` | `boolean` | `false` | Whether the notification keeps repeating, using the duration between the moment it is scheduled and `date` as the interval. The interval must be at least one minute on iOS. |
| `allowWhileIdle` | `boolean` | `false` | Whether the notification is allowed to fire while the device is in low-power idle (Doze) mode. Android only. |

###### Returns

[`Schedule`](https://v2.tauri.app/reference/javascript/notification/#schedule)

A schedule that can be assigned to the `schedule` option of a notification.

###### Example

```typescript
import { Schedule, sendNotification } from '@tauri-apps/plugin-notification';
const schedule = Schedule.at(new Date(Date.now() + 60 * 1000));
sendNotification({ title: 'Tauri', body: 'One minute later', schedule });
```

##### every()

```ts
static every(
   kind,
   count,
   allowWhileIdle?
): Schedule;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L364](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L364)

Creates a schedule that repeatedly fires the notification, once every `count` interval units.

###### Parameters

| Parameter | Type | Default value | Description |
| --- | --- | --- | --- |
| `kind` | [`ScheduleEvery`](https://v2.tauri.app/reference/javascript/notification/#scheduleevery) | `undefined` | The unit of the repeating interval. |
| `count` | `number` | `undefined` | How many interval units elapse between each notification. |
| `allowWhileIdle` | `boolean` | `false` | Whether the notification is allowed to fire while the device is in low-power idle (Doze) mode. Android only. |

###### Returns

[`Schedule`](https://v2.tauri.app/reference/javascript/notification/#schedule)

A schedule that can be assigned to the `schedule` option of a notification.

###### Example

```typescript
import { Schedule, ScheduleEvery, sendNotification } from '@tauri-apps/plugin-notification';
const schedule = Schedule.every(ScheduleEvery.Hour, 2);
sendNotification({ title: 'Tauri', body: 'Every two hours', schedule });
```

##### interval()

```ts
static interval(interval, allowWhileIdle?): Schedule;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L337](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L337)

Creates a schedule that fires the notification whenever the current date matches every field set on the given interval.

###### Parameters

| Parameter | Type | Default value | Description |
| --- | --- | --- | --- |
| `interval` | [`ScheduleInterval`](https://v2.tauri.app/reference/javascript/notification/#scheduleinterval-2) | `undefined` | The date fields the current date must match for the notification to fire. |
| `allowWhileIdle` | `boolean` | `false` | Whether the notification is allowed to fire while the device is in low-power idle (Doze) mode. Android only. |

###### Returns

[`Schedule`](https://v2.tauri.app/reference/javascript/notification/#schedule)

A schedule that can be assigned to the `schedule` option of a notification.

###### Example

```typescript
import { Schedule, sendNotification } from '@tauri-apps/plugin-notification';
// fires every day at 9:00
const schedule = Schedule.interval({ hour: 9, minute: 0 });
sendNotification({ title: 'Tauri', body: 'Good morning', schedule });
```

## Interfaces

### Action

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L393](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L393)

A button the user can tap on a notification, belonging to an [ActionType](https://v2.tauri.app/reference/javascript/notification/#actiontype).

On Android only the identifier, the title and the input flag are used. On desktop only the identifier and title are used.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `destructive?` | `boolean` | Whether the action is displayed as destructive, usually in red. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L413](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L413) |
| `foreground?` | `boolean` | Whether the app is brought to the foreground when the action is triggered. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L409](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L409) |
| `id` | `string` | The identifier of this action, reported back when the user triggers it. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L397](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L397) |
| `input?` | `boolean` | Whether triggering the action lets the user type a text response. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L417](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L417) |
| `inputButtonTitle?` | `string` | The text displayed on the button that submits the text input. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L421](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L421) |
| `inputPlaceholder?` | `string` | The placeholder displayed on the empty text input field. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L425](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L425) |
| `requiresAuthentication?` | `boolean` | Whether the device must be unlocked for the action to run. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L405](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L405) |
| `title` | `string` | The text displayed on the action button. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L401](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L401) |

* * *

### ActionPerformed

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L550](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L550)

An action the user performed on a notification.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `actionId` | `string` | The identifier of the performed action, or `tap` for the notification itself. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L552](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L552) |
| `inputValue` | `string` \| `null` | The text entered for an input action, on mobile. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L554](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L554) |
| `notification` | \| [`ActiveNotification`](https://v2.tauri.app/reference/javascript/notification/#activenotification) \| `null` | The notification the action was performed on, when the platform reports it. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L556](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L556) |

* * *

### ActionType

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L435](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L435)

A group of [Action](https://v2.tauri.app/reference/javascript/notification/#action)s a notification can display, referenced by the `actionTypeId` option of a notification.

Register it with [registerActionTypes](https://v2.tauri.app/reference/javascript/notification/#registeractiontypes) before sending a notification that uses it. On desktop, the actions become buttons on notifications that reference this type.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `actions` | [`Action`](https://v2.tauri.app/reference/javascript/notification/#action)\[\] | The list of associated actions | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L443](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L443) |
| `allowInCarPlay?` | `boolean` | Whether the notification can be displayed in a CarPlay environment. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L455](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L455) |
| `customDismissAction?` | `boolean` | Whether the app is notified when the user dismisses the notification. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L451](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L451) |
| `hiddenPreviewsBodyPlaceholder?` | `string` | The placeholder shown instead of the notification body when previews are hidden. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L447](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L447) |
| `hiddenPreviewsShowSubtitle?` | `boolean` | Whether the notification subtitle is shown even when previews are hidden. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L463](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L463) |
| `hiddenPreviewsShowTitle?` | `boolean` | Whether the notification title is shown even when previews are hidden. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L459](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L459) |
| `id` | `string` | The identifier of this action type | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L439](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L439) |

* * *

### ActiveNotification

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L496](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L496)

A notification that was delivered and is still visible in the notification center.

Returned by [active](https://v2.tauri.app/reference/javascript/notification/#active), which is only supported on mobile, and by [onAction](https://v2.tauri.app/reference/javascript/notification/#onaction) on mobile and desktop. Which fields are populated depends on the platform.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `actionTypeId?` | `string` | The identifier of the action type the notification was registered with. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L536](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L536) |
| `attachments` | [`Attachment`](https://v2.tauri.app/reference/javascript/notification/#attachment)\[\] | The attachments of the notification. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L532](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L532) |
| `body?` | `string` | The body of the notification, if it was set. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L512](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L512) |
| `data` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `string`\> | The platform extras attached to the notification, as string values. Android only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L524](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L524) |
| `extra` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `unknown`\> | The extra payload that was stored in the notification. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L528](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L528) |
| `group?` | `string` | The identifier of the group the notification belongs to. Android only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L516](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L516) |
| `groupSummary` | `boolean` | Whether the notification is the summary of its group. Android only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L520](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L520) |
| `id` | `number` | The identifier of the notification. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L500](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L500) |
| `schedule?` | [`Schedule`](https://v2.tauri.app/reference/javascript/notification/#schedule) | The schedule the notification was delivered with, if it was scheduled. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L540](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L540) |
| `sound?` | `string` | The sound resource name of the notification. iOS only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L544](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L544) |
| `tag?` | `string` | The tag the notification was posted with. Android only. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L504](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L504) |
| `title?` | `string` | The title of the notification, if it was set. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L508](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L508) |

* * *

### Attachment

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L380](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L380)

Attachment of a notification.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `id` | `string` | Attachment identifier. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L382](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L382) |
| `url` | `string` | Attachment URL. Accepts the `asset` and `file` protocols. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L384](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L384) |

* * *

### Channel

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L617](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L617)

A notification channel, the category users configure notification behavior on.

Notifications reference a channel through their `channelId` option and are not delivered when the channel does not exist. Channels are only supported on Android.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `description?` | `string` | The user visible description of this channel. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L629](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L629) |
| `id` | `string` | The identifier of this channel. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L621](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L621) |
| `importance?` | [`Importance`](https://v2.tauri.app/reference/javascript/notification/#importance) | How much the notifications of this channel interrupt the user. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L651](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L651) |
| `lightColor?` | `string` | The color of the device light, as a color string such as `#ff0000`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L643](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L643) |
| `lights?` | `boolean` | Whether the notifications of this channel blink the device light. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L639](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L639) |
| `name` | `string` | The user visible name of this channel. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L625](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L625) |
| `sound?` | `string` | The name of the sound resource played by the notifications of this channel. The resource must be placed in the app’s `res/raw` folder. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L635](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L635) |
| `vibration?` | `boolean` | Whether the notifications of this channel vibrate the device. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L647](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L647) |
| `visibility?` | [`Visibility`](https://v2.tauri.app/reference/javascript/notification/#visibility) | How much of the notifications of this channel is shown on the lock screen. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L655](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L655) |

* * *

### Options

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L25](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L25)

Options to send a notification.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `actionTypeId?` | `string` | Defines an action type for this notification. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L62](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L62) |
| `attachments?` | [`Attachment`](https://v2.tauri.app/reference/javascript/notification/#attachment)\[\] | Notification attachments. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L111](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L111) |
| `autoCancel?` | `boolean` | Automatically cancel the notification when the user clicks on it. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L127](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L127) |
| `body?` | `string` | Optional notification body. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L44](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L44) |
| `channelId?` | `string` | Identifier of the [Channel](https://v2.tauri.app/reference/javascript/notification/#channel) that deliveres this notification. If the channel does not exist, the notification won’t fire. Make sure the channel exists with listChannels and [createChannel](https://v2.tauri.app/reference/javascript/notification/#createchannel). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L36](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L36) |
| `chronometerCountDown?` | `boolean` | Sets the Chronometer to count down instead of counting up. This is only relevant if [usesChronometer](https://v2.tauri.app/reference/javascript/notification/#useschronometer) is `true`. If `when` is set to a time in the future, the chronometer will count down to zero then stop. **Android only.** | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L162](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L162) |
| `extra?` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `unknown`\> | Extra payload to store in the notification. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L115](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L115) |
| `group?` | `string` | Identifier used to group multiple notifications. [https://developer.apple.com/documentation/usernotifications/unmutablenotificationcontent/1649872-threadidentifier](https://developer.apple.com/documentation/usernotifications/unmutablenotificationcontent/1649872-threadidentifier) | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L68](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L68) |
| `groupSummary?` | `boolean` | Instructs the system that this notification is the summary of a group on Android. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L72](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L72) |
| `icon?` | `string` | Notification icon. On Android the icon must be placed in the app’s `res/drawable` folder. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L97](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L97) |
| `iconColor?` | `string` | Icon color on Android. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L107](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L107) |
| `id?` | `number` | The notification identifier to reference this object later. Must be a 32-bit integer. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L29](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L29) |
| `inboxLines?` | `string`\[\] | List of lines to add to the notification. Changes the notification style to inbox. Cannot be used with `largeBody`. Only supports up to 5 lines. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L91](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L91) |
| `largeBody?` | `string` | Multiline text. Changes the notification style to big text. Cannot be used with `inboxLines`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L54](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L54) |
| `largeIcon?` | `string` | Notification large icon (Android). The icon must be placed in the app’s `res/drawable` folder. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L103](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L103) |
| `number?` | `number` | Sets the number of items this notification represents on Android. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L139](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L139) |
| `ongoing?` | `boolean` | If true, the notification cannot be dismissed by the user on Android. An application service must manage the dismissal of the notification. It is typically used to indicate a background task that is pending (e.g. a file download) or the user is engaged with (e.g. playing music). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L123](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L123) |
| `schedule?` | [`Schedule`](https://v2.tauri.app/reference/javascript/notification/#schedule) | Schedule this notification to fire on a later time or a fixed interval. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L48](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L48) |
| `silent?` | `boolean` | Changes the notification presentation to be silent on iOS (no badge, no sound, not listed). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L131](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L131) |
| `sound?` | `string` | The sound resource name or file path for the notification. ## Platform-specific behavior: - On macOS: use system sounds (e.g., “Ping”, “Blow”) or sound files in the app bundle - On Linux: use XDG theme sounds (e.g., “message-new-instant”) or file paths - On Windows: use file paths to sound files (.wav format) - On Mobile: use resource names | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L83](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L83) |
| `summary?` | `string` | Detail text for the notification with `largeBody`, `inboxLines` or `groupSummary`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L58](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L58) |
| `title` | `string` | The title displayed on the notification. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L40](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L40) |
| `usesChronometer?` | `boolean` | Show the [when](https://v2.tauri.app/reference/javascript/notification/#when) field as a stopwatch. Instead of presenting `when` as a timestamp, the notification will show an automatically updating display of the minutes and seconds since `when`. Useful when showing an elapsed time (like an ongoing phone call or timer). **Android only.** | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L154](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L154) |
| `visibility?` | [`Visibility`](https://v2.tauri.app/reference/javascript/notification/#visibility) | Notification visibility. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L135](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L135) |
| `when?` | `number` | Set the time that the event occurred. Notifications in the panel are sorted by this time. Represented as milliseconds since the epoch (e.g. `Date.now()`). **Android only.** | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L146](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L146) |

* * *

### PendingNotification

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L471](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L471)

A notification that was scheduled and has not been delivered yet.

Returned by [pending](https://v2.tauri.app/reference/javascript/notification/#pending), which is only supported on mobile.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `body?` | `string` | The body of the notification, if it was set. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L483](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L483) |
| `id` | `number` | The identifier of the notification. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L475](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L475) |
| `schedule` | [`Schedule`](https://v2.tauri.app/reference/javascript/notification/#schedule) | The schedule that determines when the notification is delivered. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L487](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L487) |
| `title?` | `string` | The title of the notification, if it was set. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L479](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L479) |

* * *

### ScheduleInterval

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L171](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L171)

The set of date fields a scheduled notification must match to be delivered.

Fields that are not set match any value, so the notification fires on every date whose remaining components match.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `day?` | `number` | The day of the month the notification fires on. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L183](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L183) |
| `hour?` | `number` | The hour of the day the notification fires on, in the 24-hour clock. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L199](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L199) |
| `minute?` | `number` | The minute of the hour the notification fires on. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L203](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L203) |
| `month?` | `number` | The month of the year the notification fires on. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L179](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L179) |
| `second?` | `number` | The second of the minute the notification fires on. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L207](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L207) |
| `weekday?` | `number` | The day of the week the notification fires on. 1 - Sunday 2 - Monday 3 - Tuesday 4 - Wednesday 5 - Thursday 6 - Friday 7 - Saturday | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L195](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L195) |
| `year?` | `number` | The year the notification fires on. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L175](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L175) |

## Type Aliases

### PermissionState

```ts
type PermissionState = "granted" | "denied" | "prompt" | "prompt-with-rationale";
```

**Source**: undefined

## Functions

### active()

```ts
function active(): Promise<ActiveNotification[]>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L819](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L819)

Retrieves the list of active notifications.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`ActiveNotification`](https://v2.tauri.app/reference/javascript/notification/#activenotification)\[\]>

A promise resolving to the list of active notifications.

#### Example

```typescript
import { active } from '@tauri-apps/plugin-notification';
const activeNotifications = await active();
```

#### Since

2.0.0

* * *

### cancel()

```ts
function cancel(notifications): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L785](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L785)

Cancels the pending notifications with the given list of identifiers.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `notifications` | `number`\[\] | The identifiers of the pending notifications to cancel. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { cancel } from '@tauri-apps/plugin-notification';
await cancel([-34234, 23432, 4311]);
```

#### Since

2.0.0

* * *

### cancelAll()

```ts
function cancelAll(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L802](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L802)

Cancels all pending notifications.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { cancelAll } from '@tauri-apps/plugin-notification';
await cancelAll();
```

#### Since

2.0.0

* * *

### channels()

```ts
function channels(): Promise<Channel[]>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L922](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L922)

Retrieves the list of notification channels.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Channel`](https://v2.tauri.app/reference/javascript/notification/#channel)\[\]>

A promise resolving to the list of notification channels.

#### Example

```typescript
import { channels } from '@tauri-apps/plugin-notification';
const notificationChannels = await channels();
```

#### Since

2.0.0

* * *

### createChannel()

```ts
function createChannel(channel): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L886](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L886)

Creates a notification channel.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `channel` | [`Channel`](https://v2.tauri.app/reference/javascript/notification/#channel) | The channel to create. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { createChannel, Importance, Visibility } from '@tauri-apps/plugin-notification';
await createChannel({
  id: 'new-messages',
  name: 'New Messages',
  lights: true,
  vibration: true,
  importance: Importance.Default,
  visibility: Visibility.Private
});
```

#### Since

2.0.0

* * *

### isPermissionGranted()

```ts
function isPermissionGranted(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L670](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L670)

Checks if the permission to send notifications is granted.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

A promise resolving to whether the permission to send notifications is granted.

#### Example

```typescript
import { isPermissionGranted } from '@tauri-apps/plugin-notification';
const permissionGranted = await isPermissionGranted();
```

#### Since

2.0.0

* * *

### onAction()

```ts
function onAction(cb): Promise<PluginListener>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L980](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L980)

Listens to the actions the user performs on a notification.

On mobile it is emitted for notifications that reference an action type registered with [registerActionTypes](https://v2.tauri.app/reference/javascript/notification/#registeractiontypes). On desktop it is emitted when the user clicks a notification (`actionId` is `tap`) or one of its actions, for notifications shown while a listener existed and as far as the notification server reports it. Without a listener, desktop notifications are shown without their actions.

Platform-specific

-   **Windows:** a click is only reported while the toast is on screen, not once it moved to the Action Center.
-   **macOS:** two or more actions are shown in an “Options” menu, and a click on the menu button itself reports the first action. Actions are told apart by their title.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `cb` | (`event`) => `void` | The closure called with the performed action and the notification it refers to. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`PluginListener`\>

A promise resolving to a listener that can be used to stop listening for the event.

#### Example

```typescript
import { onAction } from '@tauri-apps/plugin-notification';
const unlisten = await onAction((event) => {
  console.log(`user performed ${event.actionId} on ${event.notification?.title}`);
});
```

#### Since

2.0.0

* * *

### onNotificationReceived()

```ts
function onNotificationReceived(cb): Promise<PluginListener>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L945](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L945)

Listens to notifications that are delivered while the app is running.

Only emitted on mobile.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `cb` | (`notification`) => `void` | The closure called with the notification that was delivered. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`PluginListener`\>

A promise resolving to a listener that can be used to stop listening for the event.

#### Example

```typescript
import { onNotificationReceived } from '@tauri-apps/plugin-notification';
const unlisten = await onNotificationReceived((notification) => {
  console.log(`received notification: ${notification.title}`);
});
```

#### Since

2.0.0

* * *

### pending()

```ts
function pending(): Promise<PendingNotification[]>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L766](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L766)

Retrieves the list of pending notifications.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PendingNotification`](https://v2.tauri.app/reference/javascript/notification/#pendingnotification)\[\]>

A promise resolving to the list of pending notifications.

#### Example

```typescript
import { pending } from '@tauri-apps/plugin-notification';
const pendingNotifications = await pending();
```

#### Since

2.0.0

* * *

### registerActionTypes()

```ts
function registerActionTypes(types): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L749](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L749)

Register actions that are performed when the user clicks on the notification.

On desktop the actions of a type become the buttons of the notifications that reference it; only their `id` and `title` are used there.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `types` | [`ActionType`](https://v2.tauri.app/reference/javascript/notification/#actiontype)\[\] | The action types to register. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { registerActionTypes } from '@tauri-apps/plugin-notification';
await registerActionTypes([{
  id: 'tauri',
  actions: [{
    id: 'my-action',
    title: 'Settings'
  }]
}])
```

#### Since

2.0.0

* * *

### removeActive()

```ts
function removeActive(notifications): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L841](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L841)

Removes the active notifications with the given list of identifiers.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `notifications` | `object`\[\] | The active notifications to remove, identified by their id and, on Android, their optional tag. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { removeActive } from '@tauri-apps/plugin-notification';
await removeActive([{ id: -34234 }, { id: 23432 }, { id: 4311 }])
```

On desktop only notifications shown while an [onAction](https://v2.tauri.app/reference/javascript/notification/#onaction) listener existed can be removed, and only on Linux and the BSDs. Calling [removeAllActive](https://v2.tauri.app/reference/javascript/notification/#removeallactive) removes all such notifications.

#### Since

2.0.0

* * *

### removeAllActive()

```ts
function removeAllActive(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L860](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L860)

Removes all active notifications.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { removeAllActive } from '@tauri-apps/plugin-notification';
await removeAllActive()
```

#### Since

2.0.0

* * *

### removeChannel()

```ts
function removeChannel(id): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L905](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L905)

Removes the channel with the given identifier.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The identifier of the channel to remove. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

#### Example

```typescript
import { removeChannel } from '@tauri-apps/plugin-notification';
await removeChannel('new-messages');
```

#### Since

2.0.0

* * *

### requestPermission()

```ts
function requestPermission(): Promise<NotificationPermission>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L693](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L693)

Requests the permission to send notifications.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`NotificationPermission`\>

A promise resolving to whether the user granted the permission or not.

#### Example

```typescript
import { isPermissionGranted, requestPermission } from '@tauri-apps/plugin-notification';
let permissionGranted = await isPermissionGranted();
if (!permissionGranted) {
  const permission = await requestPermission();
  permissionGranted = permission === 'granted';
}
```

#### Since

2.0.0

* * *

### sendNotification()

```ts
function sendNotification(options): void;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L717](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/notification/guest-js/index.ts#L717)

Sends a notification to the user.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `string` \| [`Options`](https://v2.tauri.app/reference/javascript/notification/#options) | The notification content, or the notification title when a string is given. |

#### Returns

`void`

#### Example

```typescript
import { isPermissionGranted, requestPermission, sendNotification } from '@tauri-apps/plugin-notification';
let permissionGranted = await isPermissionGranted();
if (!permissionGranted) {
  const permission = await requestPermission();
  permissionGranted = permission === 'granted';
}
if (permissionGranted) {
  sendNotification('Tauri is awesome!');
  sendNotification({ title: 'TAURI', body: 'Tauri is awesome!' });
}
```

#### Since

2.0.0
