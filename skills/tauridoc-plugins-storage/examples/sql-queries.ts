// Source: references/plugin/sql.md, references/reference/javascript/sql.md (SQLite / Postgres "$1" placeholders; MySQL uses "?")
import Database from '@tauri-apps/plugin-sql';

const db = await Database.load('sqlite:test.db');

// LoadOptions.autoCreate (2.6.0+, default true): do not create the database if it does not exist yet
const existingDb = await Database.load('sqlite:test.db', { autoCreate: false })

const insertResult = await db.execute(
  'INSERT into todos (id, title, status) VALUES ($1, $2, $3)',
  [todos.id, todos.title, todos.status]
);

const rows = await db.select(
   "SELECT * from todos WHERE id = $1", [ id ]
);

const success = await db.close()
