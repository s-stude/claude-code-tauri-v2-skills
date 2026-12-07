// Source: learn/window-menu.md (Creating a multi-level menu)
import { Menu, NativeIcon, Submenu } from '@tauri-apps/api/menu';

// Will become the application submenu on MacOS
await using aboutSubmenu = await Submenu.new({
  text: 'About',
  items: [
    {
      id: 'quit',
      text: 'Quit',
      action: () => {
        console.log('Quit pressed');
      },
    },
  ],
});

await using fileSubmenu = await Submenu.new({
  text: 'File',
  icon: NativeIcon.Folder, // Optional: Add an icon to the submenu
  items: [
    {
      id: 'new',
      text: 'New',
      action: () => {
        console.log('New clicked');
      },
    },
    {
      id: 'open',
      text: 'Open',
      action: () => {
        console.log('Open clicked');
      },
    },
    {
      id: 'save_as',
      text: 'Save As...',
      action: () => {
        console.log('Save As clicked');
      },
    },
  ],
});

// Note: macOS injects additional "Writing Tools" elements into "Edit" menus
// (or, failing that, any menu with the "Copy" command).
await using editSubmenu = await Submenu.new({
  text: 'Edit',
  items: [
    {
      id: 'undo',
      text: 'Undo',
      action: () => {
        console.log('Undo clicked');
      },
    },
    {
      id: 'redo',
      text: 'Redo',
      action: () => {
        console.log('Redo clicked');
      },
    },
  ],
});

await using menu = await Menu.new({
  items: [aboutSubmenu, fileSubmenu, editSubmenu],
});

await menu.setAsAppMenu();

// You can also update the submenu icon dynamically
await fileSubmenu.setIcon('icons/menu_update.png');
// Or set a native icon (only one type applies per platform)
await fileSubmenu.setIcon(NativeIcon.Folder);
