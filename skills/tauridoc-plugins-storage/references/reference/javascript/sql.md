# @tauri-apps/plugin-sql

Source: https://v2.tauri.app/reference/javascript/sql/

Interface with SQL databases through [sqlx](https://github.com/launchbadge/sqlx). Which database engines can be used depends on the drivers enabled on the Rust side of the plugin: SQLite, MySQL and PostgreSQL.

## Classes

### default

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L53](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L53)

**Database**

The `Database` class serves as the primary interface for communicating with the rust side of the sql plugin.

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new default(path): default;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L74](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L74)

Creates a `Database` instance for the given connection string without opening a connection to it. Use [Database.load](https://v2.tauri.app/reference/javascript/sql/#load) to connect to the database, or [Database.get](https://v2.tauri.app/reference/javascript/sql/#get) for a database that is already loaded.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The database connection string, such as `sqlite:test.db`. |

###### Returns

[`default`](https://v2.tauri.app/reference/javascript/sql/#default)

###### Example

```typescript
import Database from '@tauri-apps/plugin-sql'
const db = new Database('sqlite:test.db')
```

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `path` | `string` | The connection string identifying the database on the Rust side, for instance `sqlite:test.db`, `mysql://user:pass@host/database` or `postgres://user:pass@host/database`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L59](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L59) |

#### Methods

##### close()

```ts
close(db?): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L236](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L236)

**close**

Closes the database connection pool.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `db?` | `string` | Optionally state the name of a database if you are managing more than one. Otherwise, all database pools will be in scope. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

A promise resolving to `true` once the matching connection pools have been closed.

###### Example

```typescript
import Database from '@tauri-apps/plugin-sql'
const db = await Database.load('sqlite:test.db')
const success = await db.close()
```

##### execute()

```ts
execute(query, bindValues?): Promise<QueryResult>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L171](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L171)

**execute**

Passes a SQL expression to the database for execution.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `query` | `string` | The SQL statement to run, using `$1`, `$2`, … placeholders on SQLite and PostgreSQL and `?` placeholders on MySQL. |
| `bindValues?` | `unknown`\[\] | The values bound to the query placeholders, in the order they appear in the statement. Defaults to no values. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`QueryResult`](https://v2.tauri.app/reference/javascript/sql/#queryresult)\>

A promise resolving to the number of rows affected by the statement and the last inserted id.

###### Example

```typescript
import Database from '@tauri-apps/plugin-sql'
const db = await Database.load('sqlite:test.db')


// for sqlite & postgres
// INSERT example
const result = await db.execute(
   "INSERT into todos (id, title, status) VALUES ($1, $2, $3)",
   [ todos.id, todos.title, todos.status ]
);
// UPDATE example
const result = await db.execute(
   "UPDATE todos SET title = $1, completed = $2 WHERE id = $3",
   [ todos.title, todos.status, todos.id ]
);


// for mysql
// INSERT example
const result = await db.execute(
   "INSERT into todos (id, title, status) VALUES (?, ?, ?)",
   [ todos.id, todos.title, todos.status ]
);
// UPDATE example
const result = await db.execute(
   "UPDATE todos SET title = ?, completed = ? WHERE id = ?",
   [ todos.title, todos.status, todos.id ]
);
```

##### select()

```ts
select<T>(query, bindValues?): Promise<T>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L211](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L211)

**select**

Passes in a SELECT query to the database for execution.

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `query` | `string` | The SQL query to run, using `$1`, `$2`, … placeholders on SQLite and PostgreSQL and `?` placeholders on MySQL. |
| `bindValues?` | `unknown`\[\] | The values bound to the query placeholders, in the order they appear in the query. Defaults to no values. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`T`\>

A promise resolving to the selected rows, each row being an object keyed by column name.

###### Example

```typescript
import Database from '@tauri-apps/plugin-sql'
const db = await Database.load('sqlite:test.db')


// for sqlite & postgres
const result = await db.select(
   "SELECT * from todos WHERE id = $1", [ id ]
);


// for mysql
const result = await db.select(
   "SELECT * from todos WHERE id = ?", [ id ]
);
```

##### get()

```ts
static get(path): default;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L128](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L128)

**get**

A static initializer which synchronously returns an instance of the Database class while deferring the actual database connection until the first invocation or selection on the database.

# Sqlite

The path is relative to `tauri::path::BaseDirectory::App` and must start with `sqlite:`.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The database connection string, such as `sqlite:test.db`. |

###### Returns

[`default`](https://v2.tauri.app/reference/javascript/sql/#default)

A `Database` instance bound to the given connection string.

###### Example

```typescript
import Database from '@tauri-apps/plugin-sql'
const db = Database.get('sqlite:test.db')
```

##### load()

```ts
static load(path, options?): Promise<default>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L99](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L99)

**load**

A static initializer which connects to the underlying database and returns a `Database` instance once a connection to the database is established.

# Sqlite

The path is relative to `tauri::path::BaseDirectory::App` and must start with `sqlite:`.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The database connection string, such as `sqlite:test.db`. The database is created if it does not exist yet (unless `options.autoCreate` is `false`), and any migration registered for it on the Rust side is run. |
| `options?` | [`LoadOptions`](https://v2.tauri.app/reference/javascript/sql/#loadoptions) | Configuration options for connecting to the database. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`default`](https://v2.tauri.app/reference/javascript/sql/#default)\>

A promise resolving to a `Database` instance connected to the given database.

###### Example

```typescript
import Database from '@tauri-apps/plugin-sql'
const db = await Database.load('sqlite:test.db')
const existingDb = await Database.load('sqlite:test.db', { autoCreate: false })
```

## Interfaces

### LoadOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L37](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L37)

Options for loading a database.

#### Since

2.6.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `autoCreate?` | `boolean` | Whether to automatically create the database if it does not exist yet. Defaults to `true`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L42](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L42) |

* * *

### QueryResult

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L18](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L18)

The outcome of a statement run through [Database.execute](https://v2.tauri.app/reference/javascript/sql/#execute).

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `lastInsertId?` | `number` | The last inserted `id`. This value is not set for Postgres databases. If the last inserted id is required on Postgres, the `select` function must be used, with a `RETURNING` clause (`INSERT INTO todos (title) VALUES ($1) RETURNING id`). | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L29](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L29) |
| `rowsAffected` | `number` | The number of rows affected by the query. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L20](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/sql/guest-js/index.ts#L20) |
