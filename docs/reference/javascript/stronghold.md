# @tauri-apps/plugin-stronghold

Source: https://v2.tauri.app/reference/javascript/stronghold/

Store secrets and keys using the [IOTA Stronghold](https://github.com/iotaledger/stronghold.rs) encrypted database and secure runtime.

## Classes

### Client

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L386](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L386)

A client of a stronghold snapshot, owning a set of vaults and a key-value store. Clients are obtained with [Stronghold.loadClient](https://v2.tauri.app/reference/javascript/stronghold/#loadclient) and [Stronghold.createClient](https://v2.tauri.app/reference/javascript/stronghold/#createclient).

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new Client(path, name): Client;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L406](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L406)

Creates a client handle for a client that was already loaded or created. Prefer [Stronghold.loadClient](https://v2.tauri.app/reference/javascript/stronghold/#loadclient) and [Stronghold.createClient](https://v2.tauri.app/reference/javascript/stronghold/#createclient), which also register the client on the Rust side.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The path of the snapshot file the client belongs to. |
| `name` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name identifying the client inside the snapshot. |

###### Returns

[`Client`](https://v2.tauri.app/reference/javascript/stronghold/#client)

###### Example

```typescript
import { Client } from '@tauri-apps/plugin-stronghold';
const client = new Client('/path/to/snapshot.hold', 'my-client');
```

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `name` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name identifying this client inside the snapshot. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L390](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L390) |
| `path` | `string` | The path of the snapshot file this client belongs to. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L388](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L388) |

#### Methods

##### getStore()

```ts
getStore(): Store;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L443](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L443)

Gets a handle to the key-value store of this client.

###### Returns

[`Store`](https://v2.tauri.app/reference/javascript/stronghold/#store)

The store handle.

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
const store = client.getStore();
```

##### getVault()

```ts
getVault(name): Vault;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L426](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L426)

Gets a handle to the vault with the given name. The vault is created on the Rust side when the first secret is written to it.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | [`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1) | The path of the vault. |

###### Returns

[`Vault`](https://v2.tauri.app/reference/javascript/stronghold/#vault)

The vault handle.

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
const vault = client.getVault('my-vault');
```

* * *

### Location

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L163](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L163)

A pointer to a record inside a vault, either addressed by its record path ([Location.generic](https://v2.tauri.app/reference/javascript/stronghold/#generic)) or by a counter ([Location.counter](https://v2.tauri.app/reference/javascript/stronghold/#counter)).

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new Location(type, payload): Location;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L182](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L182)

Creates a location of the given kind. Prefer the [Location.generic](https://v2.tauri.app/reference/javascript/stronghold/#generic) and [Location.counter](https://v2.tauri.app/reference/javascript/stronghold/#counter) helpers, which fill the payload for you.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The location kind, either `Generic` or `Counter`. |
| `payload` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `unknown`\> | The data identifying the record inside the vault. |

###### Returns

[`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location)

###### Example

```typescript
import { Location } from '@tauri-apps/plugin-stronghold';
const location = new Location('Generic', { vault: 'my-vault', record: 'my-record' });
```

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `payload` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `unknown`\> | The location data, holding the vault path and the record path or counter. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L167](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L167) |
| `type` | `string` | The location kind, either `Generic` or `Counter`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L165](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L165) |

#### Methods

##### counter()

```ts
static counter(vault, counter): Location;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L220](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L220)

Creates a location addressing a record of a vault by a counter.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `vault` | [`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1) | The path of the vault holding the record. |
| `counter` | `number` | The counter identifying the record inside the vault. |

###### Returns

[`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location)

The location of the record.

###### Example

```typescript
import { Location } from '@tauri-apps/plugin-stronghold';
const location = Location.counter('my-vault', 0);
```

##### generic()

```ts
static generic(vault, record): Location;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L200](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L200)

Creates a location addressing a record of a vault by its record path.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `vault` | [`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1) | The path of the vault holding the record. |
| `record` | [`RecordPath`](https://v2.tauri.app/reference/javascript/stronghold/#recordpath) | The path of the record inside the vault. |

###### Returns

[`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location)

The location of the record.

###### Example

```typescript
import { Location } from '@tauri-apps/plugin-stronghold';
const location = Location.generic('my-vault', 'my-record');
```

* * *

### Store

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L454](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L454)

The key-value store of a [Client](https://v2.tauri.app/reference/javascript/stronghold/#client). Unlike a [Vault](https://v2.tauri.app/reference/javascript/stronghold/#vault), the values stored here can be read back directly.

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new Store(path, client): Store;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L473](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L473)

Creates a store handle for a client that was already loaded or created. Prefer [Client.getStore](https://v2.tauri.app/reference/javascript/stronghold/#getstore).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The path of the snapshot file the store belongs to. |
| `client` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name of the client owning the store. |

###### Returns

[`Store`](https://v2.tauri.app/reference/javascript/stronghold/#store)

###### Example

```typescript
import { Store } from '@tauri-apps/plugin-stronghold';
const store = new Store('/path/to/snapshot.hold', 'my-client');
```

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `client` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name of the client owning this store. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L458](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L458) |
| `path` | `string` | The path of the snapshot file this store belongs to. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L456](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L456) |

#### Methods

##### get()

```ts
get(key): Promise<
  | Uint8Array<ArrayBufferLike>
| null>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L492](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L492)

Reads the value of a record of this store.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | [`StoreKey`](https://v2.tauri.app/reference/javascript/stronghold/#storekey) | The key of the record. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)< | [`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\> | `null`\>

A promise resolving to the stored value, or `null` if the key does not exist.

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
const value = await client.getStore().get('my-key');
```

##### insert()

```ts
insert(
   key,
   value,
   lifetime?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L518](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L518)

Inserts a record in this store, replacing the previous value of the key. Note that the snapshot is only persisted when [Stronghold.save](https://v2.tauri.app/reference/javascript/stronghold/#save) is called.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | [`StoreKey`](https://v2.tauri.app/reference/javascript/stronghold/#storekey) | The key of the record. |
| `value` | `number`\[\] | The value of the record, as an array of bytes. |
| `lifetime?` | [`Duration`](https://v2.tauri.app/reference/javascript/stronghold/#duration) | The optional duration after which the record expires. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
const data = Array.from(new TextEncoder().encode('Hello, World!'));
await client.getStore().insert('my-key', data);
await stronghold.save();
```

##### remove()

```ts
remove(key): Promise<
  | Uint8Array<ArrayBufferLike>
| null>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L546](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L546)

Deletes a record from this store.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | [`StoreKey`](https://v2.tauri.app/reference/javascript/stronghold/#storekey) | The key of the record. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)< | [`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\> | `null`\>

A promise resolving to the deleted value, or `null` if the key did not exist.

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
await client.getStore().remove('my-key');
```

* * *

### Stronghold

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L656](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L656)

A representation of an access to a stronghold.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `path` | `string` | The path of the snapshot file backing this stronghold. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L658](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L658) |

#### Methods

##### createClient()

```ts
createClient(client): Promise<Client>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L744](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L744)

Creates a new empty client on this stronghold.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `client` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name of the client. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Client`](https://v2.tauri.app/reference/javascript/stronghold/#client)\>

A promise resolving to the created client.

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
let client;
try {
  client = await stronghold.loadClient('my-client');
} catch {
  client = await stronghold.createClient('my-client');
}
```

##### loadClient()

```ts
loadClient(client): Promise<Client>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L719](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L719)

Loads an existing client from the snapshot. The promise rejects if the client does not exist in the snapshot or was already loaded.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `client` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name of the client. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Client`](https://v2.tauri.app/reference/javascript/stronghold/#client)\>

A promise resolving to the loaded client.

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.loadClient('my-client');
```

##### save()

```ts
save(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L763](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L763)

Persists the stronghold state to the snapshot.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
await client.getStore().insert('my-key', [1, 2, 3]);
await stronghold.save();
```

##### unload()

```ts
unload(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L699](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L699)

Saves the snapshot and removes this instance from the cache.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
await stronghold.unload();
```

##### load()

```ts
static load(path, password): Promise<Stronghold>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L682](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L682)

Load the snapshot if it exists (password must match), or start a fresh stronghold instance otherwise.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The path of the snapshot file. |
| `password` | `string` | The password used to encrypt and decrypt the snapshot. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Stronghold`](https://v2.tauri.app/reference/javascript/stronghold/#stronghold)\>

A promise resolving to the stronghold instance.

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
import { appDataDir } from '@tauri-apps/api/path';
const stronghold = await Stronghold.load(`${await appDataDir()}/vault.hold`, 'password');
```

* * *

### Vault

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L565](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L565)

A key-value storage that allows create, update and delete operations. It does not allow reading the data, so one of the procedures must be used to manipulate the stored data, allowing secure storage of secrets.

#### Since

2.0.0

#### Extends

-   `ProcedureExecutor`

#### Constructors

##### Constructor

```ts
new Vault(
   path,
   client,
   name
): Vault;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L587](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L587)

Creates a vault handle for a client that was already loaded or created. Prefer [Client.getVault](https://v2.tauri.app/reference/javascript/stronghold/#getvault).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The path of the snapshot file the vault belongs to. |
| `client` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name of the client owning the vault. |
| `name` | [`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1) | The path identifying the vault inside the client. |

###### Returns

[`Vault`](https://v2.tauri.app/reference/javascript/stronghold/#vault)

###### Example

```typescript
import { Vault } from '@tauri-apps/plugin-stronghold';
const vault = new Vault('/path/to/snapshot.hold', 'my-client', 'my-vault');
```

###### Overrides

```ts
ProcedureExecutor.constructor
```

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| --- | --- | --- | --- | --- |
| `client` | [`ClientPath`](https://v2.tauri.app/reference/javascript/stronghold/#clientpath-1) | The name of the client owning this vault. | \- | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L569](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L569) |
| `name` | [`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1) | The path identifying this vault inside the client. | \- | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L571](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L571) |
| `path` | `string` | The path of the snapshot file this vault belongs to. | \- | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L567](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L567) |
| `procedureArgs` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `unknown`\> | \- | `ProcedureExecutor.procedureArgs` | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L229](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L229) |

#### Methods

##### deriveSLIP10()

```ts
deriveSLIP10(
   chain,
   source,
   sourceLocation,
   outputLocation
): Promise<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L266](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L266)

Derive a SLIP10 private key using a seed or key. The derivation is always performed on the Ed25519 curve.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `chain` | `number`\[\] | The chain path. |
| `source` | `"Seed"` \| `"Key"` | The source type, either ‘Seed’ or ‘Key’. |
| `sourceLocation` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | The source location, must be the `outputLocation` of a previous call to `generateSLIP10Seed` or `deriveSLIP10`. |
| `outputLocation` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | Location of the record where the private key will be stored. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

A promise resolving to the bytes returned by the procedure.

###### Inherited from

```ts
ProcedureExecutor.deriveSLIP10
```

##### generateBIP39()

```ts
generateBIP39(outputLocation, passphrase?): Promise<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L319](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L319)

Generate a BIP39 seed. The mnemonic is generated in English.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `outputLocation` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | The location of the record where the BIP39 seed will be stored. |
| `passphrase?` | `string` | The optional mnemonic passphrase. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

A promise resolving to the bytes returned by the procedure.

###### Inherited from

```ts
ProcedureExecutor.generateBIP39
```

##### generateSLIP10Seed()

```ts
generateSLIP10Seed(outputLocation, sizeBytes?): Promise<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L241](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L241)

Generate a SLIP10 seed for the given location.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `outputLocation` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | Location of the record where the seed will be stored. |
| `sizeBytes?` | `number` | The size in bytes of the SLIP10 seed. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

A promise resolving to the bytes returned by the procedure.

###### Inherited from

```ts
ProcedureExecutor.generateSLIP10Seed
```

##### getEd25519PublicKey()

```ts
getEd25519PublicKey(privateKeyLocation): Promise<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L342](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L342)

Gets the Ed25519 public key of a SLIP10 private key.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `privateKeyLocation` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | The location of the private key. Must be the `outputLocation` of a previous call to `deriveSLIP10`. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

A promise resolving to the public key hex string.

###### Since

2.0.0

###### Inherited from

```ts
ProcedureExecutor.getEd25519PublicKey
```

##### insert()

```ts
insert(recordPath, secret): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L615](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L615)

Writes a secret to this vault. Note that the snapshot is only persisted when [Stronghold.save](https://v2.tauri.app/reference/javascript/stronghold/#save) is called.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `recordPath` | [`RecordPath`](https://v2.tauri.app/reference/javascript/stronghold/#recordpath) | The path of the record inside this vault. |
| `secret` | `number`\[\] | The secret to store, as an array of bytes. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Stronghold } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
const secret = Array.from(new TextEncoder().encode('secret value'));
await client.getVault('my-vault').insert('my-record', secret);
await stronghold.save();
```

##### recoverBIP39()

```ts
recoverBIP39(
   mnemonic,
   outputLocation,
   passphrase?
): Promise<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L295](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L295)

Store a BIP39 mnemonic.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `mnemonic` | `string` | The mnemonic string. |
| `outputLocation` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | The location of the record where the BIP39 mnemonic will be stored. |
| `passphrase?` | `string` | The optional mnemonic passphrase. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

A promise resolving to the bytes returned by the procedure.

###### Inherited from

```ts
ProcedureExecutor.recoverBIP39
```

##### remove()

```ts
remove(location): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L641](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L641)

Deletes a secret from this vault. Only the record path of the given location is used, the vault is always this one.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `location` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | The location of the record to delete. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Stronghold, Location } from '@tauri-apps/plugin-stronghold';
const stronghold = await Stronghold.load('/path/to/snapshot.hold', 'password');
const client = await stronghold.createClient('my-client');
await client
  .getVault('my-vault')
  .remove(Location.generic('my-vault', 'my-record'));
```

##### signEd25519()

```ts
signEd25519(privateKeyLocation, msg): Promise<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L363](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L363)

Creates a Ed25519 signature from a private key.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `privateKeyLocation` | [`Location`](https://v2.tauri.app/reference/javascript/stronghold/#location) | The location of the record where the private key is stored. Must be the `outputLocation` of a previous call to `deriveSLIP10`. |
| `msg` | `string` | The message to sign. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

A promise resolving to the signature hex string.

###### Since

2.0.0

###### Inherited from

```ts
ProcedureExecutor.signEd25519
```

## Interfaces

### AddressInfo

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L82](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L82)

The address book of the peer-to-peer network. See [NetworkConfig](https://v2.tauri.app/reference/javascript/stronghold/#networkconfig) for a note on how these definitions are used.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `peers` | [`Map`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map)<`string`, [`PeerAddress`](https://v2.tauri.app/reference/javascript/stronghold/#peeraddress)\> | The known addresses of each peer, keyed by the peer identifier. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L84](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L84) |
| `relays` | `string`\[\] | The identifiers of the peers that can be used as relays. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L86](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L86) |

* * *

### ClientAccess

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L93](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L93)

The operations a remote peer is allowed to perform on a client. See [NetworkConfig](https://v2.tauri.app/reference/javascript/stronghold/#networkconfig) for a note on how these definitions are used.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `cloneVaultDefault?` | `boolean` | The default permission to clone the secrets of a vault. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L103](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L103) |
| `cloneVaultExceptions?` | [`Map`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map)<[`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1), `boolean`\> | Per-vault overrides of [ClientAccess.cloneVaultDefault](https://v2.tauri.app/reference/javascript/stronghold/#clonevaultdefault). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L105](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L105) |
| `readStore?` | `boolean` | Whether the store of the client can be read. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L107](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L107) |
| `useVaultDefault?` | `boolean` | The default permission to use the secrets stored in a vault. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L95](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L95) |
| `useVaultExceptions?` | [`Map`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map)<[`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1), `boolean`\> | Per-vault overrides of [ClientAccess.useVaultDefault](https://v2.tauri.app/reference/javascript/stronghold/#usevaultdefault). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L97](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L97) |
| `writeStore?` | `boolean` | Whether the store of the client can be written to. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L109](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L109) |
| `writeVaultDefault?` | `boolean` | The default permission to write secrets to a vault. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L99](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L99) |
| `writeVaultExceptions?` | [`Map`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map)<[`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1), `boolean`\> | Per-vault overrides of [ClientAccess.writeVaultDefault](https://v2.tauri.app/reference/javascript/stronghold/#writevaultdefault). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L101](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L101) |

* * *

### ConnectionLimits

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L52](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L52)

The limits applied to the connections of a Stronghold peer-to-peer network. See [NetworkConfig](https://v2.tauri.app/reference/javascript/stronghold/#networkconfig) for a note on how these definitions are used.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `maxEstablishedIncoming?` | `number` | The maximum number of established incoming connections. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L58](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L58) |
| `maxEstablishedOutgoing?` | `number` | The maximum number of established outgoing connections. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L60](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L60) |
| `maxEstablishedPerPeer?` | `number` | The maximum number of established connections per peer. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L62](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L62) |
| `maxEstablishedTotal?` | `number` | The maximum number of established connections, incoming and outgoing combined. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L64](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L64) |
| `maxPendingIncoming?` | `number` | The maximum number of incoming connections that can be pending at the same time. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L54](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L54) |
| `maxPendingOutgoing?` | `number` | The maximum number of outgoing connections that can be pending at the same time. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L56](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L56) |

* * *

### Duration

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L150](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L150)

A duration definition.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `nanos` | `number` | The fractional part of this Duration, in nanoseconds. Must be greater or equal to 0 and smaller than 1e+9 (the max number of nanoseoncds in a second) | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L154](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L154) |
| `secs` | `number` | The number of whole seconds contained by this Duration. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L152](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L152) |

* * *

### NetworkConfig

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L130](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L130)

The configuration of the Stronghold peer-to-peer network.

These definitions mirror the networking options of IOTA Stronghold. The plugin does not currently expose a command that consumes them, so they are only useful as type definitions.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `addresses?` | [`AddressInfo`](https://v2.tauri.app/reference/javascript/stronghold/#addressinfo) | The addresses of the known peers and of the available relays. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L142](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L142) |
| `connectionsLimit?` | [`ConnectionLimits`](https://v2.tauri.app/reference/javascript/stronghold/#connectionlimits) | The limits applied to pending and established connections. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L136](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L136) |
| `connectionTimeout?` | [`Duration`](https://v2.tauri.app/reference/javascript/stronghold/#duration) | The maximum time to wait when establishing a connection to a peer. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L134](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L134) |
| `enableMdns?` | `boolean` | Whether peers on the local network are discovered through mDNS. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L138](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L138) |
| `enableRelay?` | `boolean` | Whether connections relayed by another peer are enabled. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L140](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L140) |
| `peerPermissions?` | [`Map`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map)<`string`, [`Permissions`](https://v2.tauri.app/reference/javascript/stronghold/#permissions)\> | The permissions granted to specific peers, keyed by the peer identifier. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L144](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L144) |
| `permissionsDefault?` | [`Permissions`](https://v2.tauri.app/reference/javascript/stronghold/#permissions) | The permissions granted to the peers that have no entry in [NetworkConfig.peerPermissions](https://v2.tauri.app/reference/javascript/stronghold/#peerpermissions). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L146](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L146) |
| `requestTimeout?` | [`Duration`](https://v2.tauri.app/reference/javascript/stronghold/#duration) | The maximum time to wait for the response to an outbound request. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L132](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L132) |

* * *

### PeerAddress

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L71](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L71)

The addresses on which a remote peer can be reached. See [NetworkConfig](https://v2.tauri.app/reference/javascript/stronghold/#networkconfig) for a note on how these definitions are used.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `known` | `string`\[\] | The addresses that are known for the peer, in the multiaddr format. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L73](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L73) |
| `use_relay_fallback` | `boolean` | Whether the peer may be reached through a relay when its known addresses cannot be used. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L75](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L75) |

* * *

### Permissions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L116](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L116)

The access a remote peer is granted on the clients of a snapshot. See [NetworkConfig](https://v2.tauri.app/reference/javascript/stronghold/#networkconfig) for a note on how these definitions are used.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `default?` | [`ClientAccess`](https://v2.tauri.app/reference/javascript/stronghold/#clientaccess) | The access granted when no exception matches. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L118](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L118) |
| `exceptions?` | [`Map`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map)<[`VaultPath`](https://v2.tauri.app/reference/javascript/stronghold/#vaultpath-1), [`ClientAccess`](https://v2.tauri.app/reference/javascript/stronghold/#clientaccess)\> | The access granted for specific paths, overriding [Permissions.default](https://v2.tauri.app/reference/javascript/stronghold/#default). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L120](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L120) |

## Type Aliases

### ClientPath

```ts
type ClientPath =
  | string
  | Iterable<number>
  | ArrayLike<number>
  | ArrayBuffer;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L17](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L17)

The name of a Stronghold client, either as a UTF-8 string or as its raw byte representation.

* * *

### RecordPath

```ts
type RecordPath =
  | string
  | Iterable<number>
  | ArrayLike<number>
  | ArrayBuffer;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L33](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L33)

The path of a record inside a vault, either as a UTF-8 string or as its raw byte representation.

* * *

### StoreKey

```ts
type StoreKey =
  | string
  | Iterable<number>
  | ArrayLike<number>
  | ArrayBuffer;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L42](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L42)

The key of a record in a client store. Note that the store commands read the key as a string on the Rust side, so string keys are the safe choice.

* * *

### VaultPath

```ts
type VaultPath =
  | string
  | Iterable<number>
  | ArrayLike<number>
  | ArrayBuffer;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L25](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/stronghold/guest-js/index.ts#L25)

The path of a vault inside a client, either as a UTF-8 string or as its raw byte representation.
