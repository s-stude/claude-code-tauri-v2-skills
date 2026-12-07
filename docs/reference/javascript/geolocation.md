# @tauri-apps/plugin-geolocation

Source: https://v2.tauri.app/reference/javascript/geolocation/

Get and track the device’s current position, mirroring the W3C Geolocation API.

## Type Aliases

### Coordinates

```ts
type Coordinates = object;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L21](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L21)

The GPS coordinates of a [Position](https://v2.tauri.app/reference/javascript/geolocation/#position), along with the accuracy of each reading.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `accuracy` | `number` | Accuracy level of the latitude and longitude coordinates in meters. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L33](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L33) |
| `altitude` | `number` \| `null` | The altitude the user is at, if available. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L42](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L42) |
| `altitudeAccuracy` | `number` \| `null` | Accuracy level of the altitude coordinate in meters, if available. Available on all iOS versions and on Android 8 and above. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L38](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L38) |
| `heading` | `number` \| `null` | The heading the user is facing, if available. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L50](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L50) |
| `latitude` | `number` | Latitude in decimal degrees. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L25](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L25) |
| `longitude` | `number` | Longitude in decimal degrees. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L29](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L29) |
| `speed` | `number` \| `null` | The speed the user is traveling, in meters per second, if available. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L46](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L46) |

* * *

### PermissionStatus

```ts
type PermissionStatus = object;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L56](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L56)

The current permission state for the geolocation APIs.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `coarseLocation` | `PermissionState` | Permissions state for the coarseLoaction alias. On Android it requests/checks ACCESS\_COARSE\_LOCATION. On Android 12+, users can choose between Approximate location (ACCESS\_COARSE\_LOCATION) and Precise location (ACCESS\_FINE\_LOCATION). On iOS it will have the same value as the `location` alias. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L74](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L74) |
| `location` | `PermissionState` | Permission state for the location alias. On Android it requests/checks both ACCESS\_COARSE\_LOCATION and ACCESS\_FINE\_LOCATION permissions. On iOS it requests/checks location permissions. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L64](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L64) |

* * *

### PermissionType

```ts
type PermissionType = "location" | "coarseLocation";
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L84](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L84)

The individual permission aliases that can be requested with [requestPermissions](https://v2.tauri.app/reference/javascript/geolocation/#requestpermissions).

`location` maps to both the coarse and fine location permissions on Android and to the standard location permission on iOS. `coarseLocation` maps to the coarse location permission only on Android, and behaves the same as `location` on iOS.

* * *

### Position

```ts
type Position = object;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L89](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L89)

A geolocation reading, as returned by [getCurrentPosition](https://v2.tauri.app/reference/javascript/geolocation/#getcurrentposition) and passed to the callback of [watchPosition](https://v2.tauri.app/reference/javascript/geolocation/#watchposition).

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `coords` | [`Coordinates`](https://v2.tauri.app/reference/javascript/geolocation/#coordinates) | The GPS coordinates along with the accuracy of the data. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L97](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L97) |
| `timestamp` | `number` | Creation time for these coordinates, in milliseconds since the Unix epoch. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L93](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L93) |

* * *

### PositionOptions

```ts
type PositionOptions = object;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L103](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L103)

Options used to configure a [getCurrentPosition](https://v2.tauri.app/reference/javascript/geolocation/#getcurrentposition) or [watchPosition](https://v2.tauri.app/reference/javascript/geolocation/#watchposition) request.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `enableHighAccuracy` | `boolean` | High accuracy mode (such as GPS, if available) Will be ignored on Android 12+ if users didn’t grant the ACCESS\_FINE\_LOCATION permission (`coarseLocation` permission). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L108](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L108) |
| `maximumAge` | `number` | The maximum age in milliseconds of a possible cached position that is acceptable to return. Default: 0 Ignored on iOS | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L119](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L119) |
| `timeout` | `number` | The maximum wait time in milliseconds for location updates. Ignored on iOS | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L113](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L113) |

## Functions

### checkPermissions()

```ts
function checkPermissions(): Promise<PermissionStatus>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L215](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L215)

Returns the current state of the geolocation permissions. Rejects if location services are disabled on the device.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PermissionStatus`](https://v2.tauri.app/reference/javascript/geolocation/#permissionstatus)\>

A promise resolving to the current [PermissionStatus](https://v2.tauri.app/reference/javascript/geolocation/#permissionstatus).

#### Example

```typescript
import { checkPermissions } from '@tauri-apps/plugin-geolocation';
const permission = await checkPermissions();
```

#### Since

2.0.0

* * *

### clearWatch()

```ts
function clearWatch(channelId): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L197](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L197)

Stops the position watcher registered with [watchPosition](https://v2.tauri.app/reference/javascript/geolocation/#watchposition).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `channelId` | `number` | The id returned by [watchPosition](https://v2.tauri.app/reference/javascript/geolocation/#watchposition). |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { clearWatch } from '@tauri-apps/plugin-geolocation';
await clearWatch(watchId);
```

#### Since

2.0.0

* * *

### getCurrentPosition()

```ts
function getCurrentPosition(options?): Promise<Position>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L177](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L177)

Returns the device’s current position, similar to the W3C `navigator.geolocation.getCurrentPosition` API.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options?` | [`PositionOptions`](https://v2.tauri.app/reference/javascript/geolocation/#positionoptions) | Configuration for the position request. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Position`](https://v2.tauri.app/reference/javascript/geolocation/#position)\>

A promise resolving to the current [Position](https://v2.tauri.app/reference/javascript/geolocation/#position).

#### Example

```typescript
import { getCurrentPosition } from '@tauri-apps/plugin-geolocation';
const position = await getCurrentPosition();
```

#### Since

2.0.0

* * *

### requestPermissions()

```ts
function requestPermissions(permissions): Promise<PermissionStatus>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L232](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L232)

Requests the given geolocation permissions, prompting the user if needed. Rejects if location services are disabled on the device.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `permissions` | \| [`PermissionType`](https://v2.tauri.app/reference/javascript/geolocation/#permissiontype)\[\] \| `null` | The permissions to request, or `null` to request all of them. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PermissionStatus`](https://v2.tauri.app/reference/javascript/geolocation/#permissionstatus)\>

A promise resolving to the resulting [PermissionStatus](https://v2.tauri.app/reference/javascript/geolocation/#permissionstatus).

#### Example

```typescript
import { requestPermissions } from '@tauri-apps/plugin-geolocation';
const permission = await requestPermissions(['location']);
```

#### Since

2.0.0

* * *

### watchPosition()

```ts
function watchPosition(options, cb): Promise<number>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L145](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/geolocation/guest-js/index.ts#L145)

Registers a callback that is invoked with the device’s position whenever it changes, similar to the W3C `navigator.geolocation.watchPosition` API. Pass the returned id to [clearWatch](https://v2.tauri.app/reference/javascript/geolocation/#clearwatch) to stop watching.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | [`PositionOptions`](https://v2.tauri.app/reference/javascript/geolocation/#positionoptions) | Configuration for the position watcher. |
| `cb` | (`location`, `error?`) => `void` | Callback invoked with the new [Position](https://v2.tauri.app/reference/javascript/geolocation/#position) on success, or `null` and an error message when a read fails. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`number`\>

A promise resolving to the id of the registered watcher.

#### Example

```typescript
import { watchPosition } from '@tauri-apps/plugin-geolocation';
const watchId = await watchPosition(
  { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
  (position, error) => {
    if (error) {
      console.error(error)
    } else {
      console.log(position)
    }
  }
);
```

#### Since

2.0.0
