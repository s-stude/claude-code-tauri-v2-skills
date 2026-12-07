// Source: learn/window-menu.md (Prevent JavaScript menu leaks, await using; Tauri 2.12+)
import { Menu, PredefinedMenuItem } from '@tauri-apps/api/menu';

await using copy = await PredefinedMenuItem.new({ item: 'Copy' });
await using menu = await Menu.new({ items: [copy] });
await using prev = await menu.setAsAppMenu();
