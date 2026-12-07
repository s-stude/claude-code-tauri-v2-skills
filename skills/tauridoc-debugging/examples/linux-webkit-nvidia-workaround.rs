// Source: references/develop/debug/linux-graphics.md
// Only ship this unconditionally if you verified your app is affected.
fn main() {
  // Workaround for WebKitGTK on NVIDIA, see tauri-apps/tauri#9394
  // `set_var` is `unsafe` since Rust 2024: call it before any other thread is spawned
  #[cfg(target_os = "linux")]
  unsafe {
    std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
  }

  tauri::Builder::default()
    // ...
}
