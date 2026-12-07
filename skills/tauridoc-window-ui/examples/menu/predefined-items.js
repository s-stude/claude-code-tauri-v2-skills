// Source: learn/window-menu.md (Creating predefined menu)
import { Menu, PredefinedMenuItem, Submenu } from '@tauri-apps/api/menu';

// macOS injects additional "Writing Tools" menu items into your "Edit" menu,
// or, if that's missing, whichever menu has this copy item:
await using copy = await PredefinedMenuItem.new({
  text: 'copy-text',
  item: 'Copy',
});

await using separator = await PredefinedMenuItem.new({
  text: 'separator-text',
  item: 'Separator',
});

await using undo = await PredefinedMenuItem.new({
  text: 'undo-text',
  item: 'Undo',
});

await using redo = await PredefinedMenuItem.new({
  text: 'redo-text',
  item: 'Redo',
});

await using cut = await PredefinedMenuItem.new({
  text: 'cut-text',
  item: 'Cut',
});

await using paste = await PredefinedMenuItem.new({
  text: 'paste-text',
  item: 'Paste',
});

await using select_all = await PredefinedMenuItem.new({
  text: 'select_all-text',
  item: 'SelectAll',
});

// Becomes the application submenu on MacOS
await using about = await Submenu.new({ text: 'About', items: [] });

await using predefined = await Submenu.new({
  text: 'Predefined',
  items: [copy, separator, undo, redo, cut, paste, select_all],
});

await using menu = await Menu.new({
  items: [about, predefined],
});

await menu.setAsAppMenu();
