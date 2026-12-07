// Source: reference/config.md (app > appDirectoriesOverride, set at runtime)
use tauri::utils::config::AppDirectoriesOverride;


fn main() {
  // on an actual app, remove the string argument
  let mut context = tauri::generate_context!("../tauri/test/fixture/src-tauri/tauri.conf.json");


  if let Ok(data_dir) = std::env::var("MY_APP_DATA_DIR") {
    context.config_mut().app.app_directories_override =
      Some(AppDirectoriesOverride::Root(data_dir.into()));
  }


  tauri::Builder::default()
    .run(context)
    .expect("error while running tauri application");
}
