#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
// Source: learn/window-menu.md (Creating predefined menu)
use tauri::menu::{MenuBuilder, PredefinedMenuItem, SubmenuBuilder};

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            // Becomes the application submenu on macOS
            let about_menu = SubmenuBuilder::new(app, "About").build()?;

            let predefined_menu = SubmenuBuilder::new(app, "Predefined")
                .copy()
                .separator()
                .undo()
                .redo()
                .cut()
                .paste()
                .select_all()
                .item(&PredefinedMenuItem::copy(app, Some("custom text"))?)
                .build()?;

            let menu = MenuBuilder::new(app)
                .items(&[&about_menu, &predefined_menu])
                .build()?;
            app.set_menu(menu)?;

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
