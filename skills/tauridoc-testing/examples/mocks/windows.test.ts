// Source: references/develop/tests/mocking.md (Windows)
import { beforeAll, expect, test } from 'vitest';
import { randomFillSync } from 'crypto';

import { mockIPC, mockWindows } from '@tauri-apps/api/mocks';

// jsdom doesn't come with a WebCrypto implementation
beforeAll(() => {
  Object.defineProperty(window, 'crypto', {
    value: {
      // @ts-ignore
      getRandomValues: (buffer) => {
        return randomFillSync(buffer);
      },
    },
  });
});

test('invoke', async () => {
  mockWindows('main', 'second', 'third');
  // `getAllWebviewWindows()` asks the backend for the window list
  mockIPC((cmd) => {
    if (cmd === 'plugin:window|get_all_windows') {
      return ['main', 'second', 'third'];
    }
  });

  const { getCurrentWebviewWindow, getAllWebviewWindows } =
    await import('@tauri-apps/api/webviewWindow');

  expect(getCurrentWebviewWindow()).toHaveProperty('label', 'main');
  expect((await getAllWebviewWindows()).map((w) => w.label)).toEqual([
    'main',
    'second',
    'third',
  ]);
});
