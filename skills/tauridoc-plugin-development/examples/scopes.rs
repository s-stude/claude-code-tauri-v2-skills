// Source: references/develop/plugins.md (Scope, Command Scope, Global Scope)

// src/scope.rs
#[derive(Debug, serde::Deserialize, schemars::JsonSchema)]
pub struct Entry {
    pub binary: String,
}

// src/commands.rs - command-specific scope from the consumer's capability
use tauri::ipc::CommandScope;
use crate::scope::Entry;

async fn spawn<R: tauri::Runtime>(app: tauri::AppHandle<R>, command_scope: CommandScope<Entry>) -> Result<()> {
  let allowed = command_scope.allows();
  let denied = command_scope.denies();
  todo!()
}

// src/commands.rs - global plugin scope
use tauri::ipc::GlobalScope;
use crate::scope::Entry;

async fn spawn<R: tauri::Runtime>(app: tauri::AppHandle<R>, scope: GlobalScope<Entry>) -> Result<()> {
  let allowed = scope.allows();
  let denied = scope.denies();
  todo!()
}
