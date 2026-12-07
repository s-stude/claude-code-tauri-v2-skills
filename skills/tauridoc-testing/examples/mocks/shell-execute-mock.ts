// Source: references/develop/tests/mocking.md
// Mock shell Command execute() and spawn() / sidecars: execute resolves with output, spawn gets an onEvent channel.
import { mockIPC } from '@tauri-apps/api/mocks';
import type { Channel } from '@tauri-apps/api/core';

mockIPC(async (cmd, args) => {
  if (cmd === 'plugin:shell|execute') {
    return {
      code: 0,
      signal: null,
      stdout: 'some data sent from the process',
      stderr: '',
    };
  }

  if (cmd === 'plugin:shell|spawn') {
    const { onEvent } = args as { onEvent: Channel<unknown> };

    // 'Stdout' event can be called multiple times
    onEvent.onmessage({
      event: 'Stdout',
      payload: 'some data sent from the process',
    });

    // 'Terminated' event must be called at the end to resolve the promise
    onEvent.onmessage({
      event: 'Terminated',
      payload: {
        code: 0,
        signal: null,
      },
    });

    // the process id
    return 1;
  }
});
