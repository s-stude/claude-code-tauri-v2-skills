# @tauri-apps/plugin-shell

Source: https://v2.tauri.app/reference/javascript/shell/

Access the system shell. Allows you to spawn child processes and manage files and URLs using their default application.

## Security

This API has a scope configuration that forces you to restrict the programs and arguments that can be used.

### Restricting access to the [\`open\`](https://v2.tauri.app/reference/javascript/shell/#open) API

On the configuration object, `open: true` means that the [open](https://v2.tauri.app/reference/javascript/shell/#open) API can be used with any URL, as the argument is validated with the `^((mailto:\w+)|(tel:\w+)|(https?://\w+)).+` regex. You can change that regex by changing the boolean value to a string, e.g. `open: ^https://github.com/`.

### Restricting access to the [\`Command\`](https://v2.tauri.app/reference/javascript/shell/#command) APIs

The plugin permissions object has a `scope` field that defines an array of CLIs that can be used. Each CLI is a configuration object `{ name: string, cmd: string, sidecar?: bool, args?: boolean | Arg[] }`.

-   `name`: the unique identifier of the command, passed to the [Command.create function](https://v2.tauri.app/reference/javascript/shell/#create). If it’s a sidecar, this must be the value defined on `tauri.conf.json > bundle > externalBin`.
-   `cmd`: the program that is executed on this configuration. If it’s a sidecar, this value is ignored.
-   `sidecar`: whether the object configures a sidecar or a system program.
-   `args`: the arguments that can be passed to the program. By default no arguments are allowed.
    -   `true` means that any argument list is allowed.
    -   `false` means that no arguments are allowed.
    -   otherwise an array can be configured. Each item is either a string representing the fixed argument value or a `{ validator: string }` that defines a regex validating the argument value.

#### Example scope configuration

CLI: `git commit -m "the commit message"`

Capability:

```json
{
  "permissions": [
    {
      "identifier": "shell:allow-execute",
      "allow": [
        {
          "name": "run-git-commit",
          "cmd": "git",
          "args": ["commit", "-m", { "validator": "\\S+" }]
        }
      ]
    }
  ]
}
```

Usage:

```typescript
import { Command } from '@tauri-apps/plugin-shell'
Command.create('run-git-commit', ['commit', '-m', 'the commit message'])
```

Trying to execute any API with a program not configured on the scope results in a promise rejection due to denied access.

## Classes

### Child

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L447](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L447)

A handle to a child process spawned with [Command.spawn](https://v2.tauri.app/reference/javascript/shell/#spawn), which can be used to write to its `stdin` or to kill it.

#### Since

2.0.0

#### Constructors

##### Constructor

```ts
new Child(pid): Child;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L466](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L466)

Creates a handle to the child process with the given process id.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `pid` | `number` | The process id of the child process. |

###### Returns

[`Child`](https://v2.tauri.app/reference/javascript/shell/#child)

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
// a `Child` is usually obtained by spawning a command:
const child = await Command.create('node').spawn();
console.log(child.pid);
```

###### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `pid` | `number` | The child process `pid`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L449](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L449) |

#### Methods

##### kill()

```ts
kill(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L509](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L509)

Kills the child process.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
const child = await command.spawn();
await child.kill();
```

###### Since

2.0.0

##### write()

```ts
write(data): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L487](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L487)

Writes `data` to the `stdin`.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `data` | [`IOPayload`](https://v2.tauri.app/reference/javascript/shell/#iopayload) \| `number`\[\] | The message to write, either a string or a byte array. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
const child = await command.spawn();
await child.write('message');
await child.write([0, 1, 2, 3, 4, 5]);
```

###### Since

2.0.0

* * *

### Command

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L560](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L560)

The entry point for spawning child processes. It emits the `close` and `error` events.

#### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.on('close', data => {
  console.log(`command finished with code ${data.code} and signal ${data.signal}`)
});
command.on('error', error => console.error(`command error: "${error}"`));
command.stdout.on('data', line => console.log(`command stdout: "${line}"`));
command.stderr.on('data', line => console.log(`command stderr: "${line}"`));


const child = await command.spawn();
console.log('pid:', child.pid);
```

#### Since

2.0.0

#### Extends

-   [`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter)<[`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents)\>

#### Type Parameters

| Type Parameter |
| --- |
| `O` _extends_ [`IOPayload`](https://v2.tauri.app/reference/javascript/shell/#iopayload) |

#### Properties

| Property | Modifier | Type | Description | Defined in |
| --- | --- | --- | --- | --- |
| `stderr` | `readonly` | [`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter)<[`OutputEvents`](https://v2.tauri.app/reference/javascript/shell/#outputevents)<`O`\>> | Event emitter for the `stderr`. Emits the `data` event. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L570](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L570) |
| `stdout` | `readonly` | [`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter)<[`OutputEvents`](https://v2.tauri.app/reference/javascript/shell/#outputevents)<`O`\>> | Event emitter for the `stdout`. Emits the `data` event. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L568](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L568) |

#### Methods

##### addListener()

```ts
addListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L147](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L147)

Alias for `emitter.on(eventName, listener)`.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.addListener('error', (error) => console.error(error));
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`addListener`](https://v2.tauri.app/reference/javascript/shell/#addlistener-1)

##### execute()

```ts
execute(): Promise<ChildProcess<O>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L849](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L849)

Executes the command as a child process, waiting for it to finish and collecting all of its output.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`ChildProcess`](https://v2.tauri.app/reference/javascript/shell/#childprocess)<`O`\>>

A promise resolving to the child process output.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const output = await Command.create('echo', 'message').execute();
assert(output.code === 0);
assert(output.signal === null);
assert(output.stdout === 'message');
assert(output.stderr === '');
```

###### Since

2.0.0

##### listenerCount()

```ts
listenerCount<N>(eventName): number;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L364](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L364)

Returns the number of listeners listening to the event named `eventName`.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to count the listeners of. |

###### Returns

`number`

The number of listeners registered for the given event.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.on('close', () => {});
console.log(command.listenerCount('close')); // 1
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`listenerCount`](https://v2.tauri.app/reference/javascript/shell/#listenercount-1)

##### off()

```ts
off<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L271](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L271)

Removes the all specified listener from the listener array for the event eventName Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to stop listening to. |
| `listener` | (`arg`) => `void` | The exact callback that was registered before. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
const listener = (error: string) => console.error(error);
command.on('error', listener);
command.off('error', listener);
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`off`](https://v2.tauri.app/reference/javascript/shell/#off-1)

##### on()

```ts
on<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L204](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L204)

Adds the `listener` function to the end of the listeners array for the event named `eventName`. No checks are made to see if the `listener` has already been added. Multiple calls passing the same combination of `eventName`and `listener` will result in the `listener` being added, and called, multiple times.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.on('close', (data) => {
  console.log(`command finished with code ${data.code}`);
});
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`on`](https://v2.tauri.app/reference/javascript/shell/#on-1)

##### once()

```ts
once<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L240](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L240)

Adds a **one-time**`listener` function for the event named `eventName`. The next time `eventName` is triggered, this listener is removed and then invoked.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to once. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.once('close', (data) => {
  console.log(`command finished with code ${data.code}`);
});
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`once`](https://v2.tauri.app/reference/javascript/shell/#once-1)

##### prependListener()

```ts
prependListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L393](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L393)

Adds the `listener` function to the _beginning_ of the listeners array for the event named `eventName`. No checks are made to see if the `listener` has already been added. Multiple calls passing the same combination of `eventName`and `listener` will result in the `listener` being added, and called, multiple times.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.prependListener('error', (error) => console.error(error));
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`prependListener`](https://v2.tauri.app/reference/javascript/shell/#prependlistener-1)

##### prependOnceListener()

```ts
prependOnceListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L427](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L427)

Adds a **one-time**`listener` function for the event named `eventName` to the\_beginning\_ of the listeners array. The next time `eventName` is triggered, this listener is removed, and then invoked.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to once. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.prependOnceListener('error', (error) => console.error(error));
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`prependOnceListener`](https://v2.tauri.app/reference/javascript/shell/#prependoncelistener-1)

##### removeAllListeners()

```ts
removeAllListeners<N>(event?): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L304](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L304)

Removes all listeners, or those of the specified eventName.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event?` | `N` | The name of the event to remove the listeners of. When omitted, the listeners of every event are removed. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.on('error', (error) => console.error(error));
command.removeAllListeners('error');
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`removeAllListeners`](https://v2.tauri.app/reference/javascript/shell/#removealllisteners-1)

##### removeListener()

```ts
removeListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L173](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L173)

Alias for `emitter.off(eventName, listener)`.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ keyof [`CommandEvents`](https://v2.tauri.app/reference/javascript/shell/#commandevents) |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to stop listening to. |
| `listener` | (`arg`) => `void` | The exact callback that was registered before. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
const listener = (error: string) => console.error(error);
command.addListener('error', listener);
command.removeListener('error', listener);
```

###### Since

2.0.0

###### Inherited from

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter).[`removeListener`](https://v2.tauri.app/reference/javascript/shell/#removelistener-1)

##### spawn()

```ts
spawn(): Promise<Child>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L798](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L798)

Executes the command as a child process, returning a handle to it.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Child`](https://v2.tauri.app/reference/javascript/shell/#child)\>

A promise resolving to the child process handle.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.stdout.on('data', (line) => console.log(line));
const child = await command.spawn();
console.log('pid:', child.pid);
```

###### Since

2.0.0

##### create()

Creates a command to execute the given program.

###### Param

**program**

The program to execute. It must be configured in your project’s capabilities.

###### Param

**args**

The arguments to pass to the program. Defaults to no arguments.

###### Param

**options**

Spawn options such as the working directory, the environment variables and the character encoding of the process output.

###### Since

2.0.0

###### Call Signature

```ts
static create(program, args?): Command<string>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L610](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L610)

Creates a command to execute the given program, decoding its output as text.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `program` | `string` | The program to execute. It must be configured in your project’s capabilities. |
| `args?` | `string` \| `string`\[\] | The arguments to pass to the program. Defaults to no arguments. |

###### Returns

[`Command`](https://v2.tauri.app/reference/javascript/shell/#command)<`string`\>

The command instance, ready to be spawned or executed.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('my-app', ['run', 'tauri']);
const output = await command.execute();
```

###### Since

2.0.0

###### Call Signature

```ts
static create(
   program,
   args?,
   options?
): Command<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L632](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L632)

Creates a command to execute the given program, keeping its output as raw bytes.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `program` | `string` | The program to execute. It must be configured in your project’s capabilities. |
| `args?` | `string` \| `string`\[\] | The arguments to pass to the program. Defaults to no arguments. |
| `options?` | [`SpawnOptions`](https://v2.tauri.app/reference/javascript/shell/#spawnoptions) & `object` | Spawn options using the `raw` encoding, which makes the process output be delivered as `Uint8Array` instead of `string`. |

###### Returns

[`Command`](https://v2.tauri.app/reference/javascript/shell/#command)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

The command instance, ready to be spawned or executed.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('my-app', ['run', 'tauri'], { encoding: 'raw' });
const output = await command.execute();
console.log(output.stdout); // a Uint8Array
```

###### Since

2.0.0

###### Call Signature

```ts
static create(
   program,
   args?,
   options?
): Command<string>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L657](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L657)

Creates a command to execute the given program with the given spawn options.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `program` | `string` | The program to execute. It must be configured in your project’s capabilities. |
| `args?` | `string` \| `string`\[\] | The arguments to pass to the program. Defaults to no arguments. |
| `options?` | [`SpawnOptions`](https://v2.tauri.app/reference/javascript/shell/#spawnoptions) | Spawn options such as the working directory, the environment variables and the character encoding of the process output. |

###### Returns

[`Command`](https://v2.tauri.app/reference/javascript/shell/#command)<`string`\>

The command instance, ready to be spawned or executed.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('my-app', ['run', 'tauri'], { cwd: '/path/to/project' });
const output = await command.execute();
```

###### Since

2.0.0

##### sidecar()

Creates a command to execute the given sidecar program.

###### Param

**program**

The sidecar program to execute. It must be configured in your project’s capabilities and defined on `tauri.conf.json > bundle > externalBin`.

###### Param

**args**

The arguments to pass to the program. Defaults to no arguments.

###### Param

**options**

Spawn options such as the working directory, the environment variables and the character encoding of the process output.

###### Since

2.0.0

###### Call Signature

```ts
static sidecar(program, args?): Command<string>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L703](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L703)

Creates a command to execute the given sidecar program, decoding its output as text.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `program` | `string` | The sidecar program to execute. It must be configured in your project’s capabilities and defined on `tauri.conf.json > bundle > externalBin`. |
| `args?` | `string` \| `string`\[\] | The arguments to pass to the program. Defaults to no arguments. |

###### Returns

[`Command`](https://v2.tauri.app/reference/javascript/shell/#command)<`string`\>

The command instance, ready to be spawned or executed.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.sidecar('my-sidecar');
const output = await command.execute();
```

###### Since

2.0.0

###### Call Signature

```ts
static sidecar(
   program,
   args?,
   options?
): Command<Uint8Array<ArrayBufferLike>>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L726](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L726)

Creates a command to execute the given sidecar program, keeping its output as raw bytes.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `program` | `string` | The sidecar program to execute. It must be configured in your project’s capabilities and defined on `tauri.conf.json > bundle > externalBin`. |
| `args?` | `string` \| `string`\[\] | The arguments to pass to the program. Defaults to no arguments. |
| `options?` | [`SpawnOptions`](https://v2.tauri.app/reference/javascript/shell/#spawnoptions) & `object` | Spawn options using the `raw` encoding, which makes the process output be delivered as `Uint8Array` instead of `string`. |

###### Returns

[`Command`](https://v2.tauri.app/reference/javascript/shell/#command)<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)<`ArrayBufferLike`\>>

The command instance, ready to be spawned or executed.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.sidecar('my-sidecar', [], { encoding: 'raw' });
const output = await command.execute();
console.log(output.stdout); // a Uint8Array
```

###### Since

2.0.0

###### Call Signature

```ts
static sidecar(
   program,
   args?,
   options?
): Command<string>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L752](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L752)

Creates a command to execute the given sidecar program with the given spawn options.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `program` | `string` | The sidecar program to execute. It must be configured in your project’s capabilities and defined on `tauri.conf.json > bundle > externalBin`. |
| `args?` | `string` \| `string`\[\] | The arguments to pass to the program. Defaults to no arguments. |
| `options?` | [`SpawnOptions`](https://v2.tauri.app/reference/javascript/shell/#spawnoptions) | Spawn options such as the working directory, the environment variables and the character encoding of the process output. |

###### Returns

[`Command`](https://v2.tauri.app/reference/javascript/shell/#command)<`string`\>

The command instance, ready to be spawned or executed.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.sidecar('my-sidecar', [], { cwd: '/path/to/project' });
const output = await command.execute();
```

###### Since

2.0.0

* * *

### EventEmitter

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L124](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L124)

A minimal event emitter modeled after Node.js’ `EventEmitter`, used by [Command](https://v2.tauri.app/reference/javascript/shell/#command) and by its `stdout` and `stderr` streams.

#### Since

2.0.0

#### Extended by

-   [`Command`](https://v2.tauri.app/reference/javascript/shell/#command)

#### Type Parameters

| Type Parameter |
| --- |
| `E` _extends_ [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `any`\> |

#### Constructors

##### Constructor

```ts
new EventEmitter<E>(): EventEmitter<E>;
```

###### Returns

[`EventEmitter`](https://v2.tauri.app/reference/javascript/shell/#eventemitter)<`E`\>

#### Methods

##### addListener()

```ts
addListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L147](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L147)

Alias for `emitter.on(eventName, listener)`.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.addListener('error', (error) => console.error(error));
```

###### Since

2.0.0

##### listenerCount()

```ts
listenerCount<N>(eventName): number;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L364](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L364)

Returns the number of listeners listening to the event named `eventName`.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to count the listeners of. |

###### Returns

`number`

The number of listeners registered for the given event.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.on('close', () => {});
console.log(command.listenerCount('close')); // 1
```

###### Since

2.0.0

##### off()

```ts
off<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L271](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L271)

Removes the all specified listener from the listener array for the event eventName Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to stop listening to. |
| `listener` | (`arg`) => `void` | The exact callback that was registered before. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
const listener = (error: string) => console.error(error);
command.on('error', listener);
command.off('error', listener);
```

###### Since

2.0.0

##### on()

```ts
on<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L204](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L204)

Adds the `listener` function to the end of the listeners array for the event named `eventName`. No checks are made to see if the `listener` has already been added. Multiple calls passing the same combination of `eventName`and `listener` will result in the `listener` being added, and called, multiple times.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.on('close', (data) => {
  console.log(`command finished with code ${data.code}`);
});
```

###### Since

2.0.0

##### once()

```ts
once<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L240](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L240)

Adds a **one-time**`listener` function for the event named `eventName`. The next time `eventName` is triggered, this listener is removed and then invoked.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to once. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.once('close', (data) => {
  console.log(`command finished with code ${data.code}`);
});
```

###### Since

2.0.0

##### prependListener()

```ts
prependListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L393](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L393)

Adds the `listener` function to the _beginning_ of the listeners array for the event named `eventName`. No checks are made to see if the `listener` has already been added. Multiple calls passing the same combination of `eventName`and `listener` will result in the `listener` being added, and called, multiple times.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.prependListener('error', (error) => console.error(error));
```

###### Since

2.0.0

##### prependOnceListener()

```ts
prependOnceListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L427](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L427)

Adds a **one-time**`listener` function for the event named `eventName` to the\_beginning\_ of the listeners array. The next time `eventName` is triggered, this listener is removed, and then invoked.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to listen to once. |
| `listener` | (`arg`) => `void` | The callback invoked with the event payload. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.prependOnceListener('error', (error) => console.error(error));
```

###### Since

2.0.0

##### removeAllListeners()

```ts
removeAllListeners<N>(event?): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L304](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L304)

Removes all listeners, or those of the specified eventName.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event?` | `N` | The name of the event to remove the listeners of. When omitted, the listeners of every event are removed. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
command.on('error', (error) => console.error(error));
command.removeAllListeners('error');
```

###### Since

2.0.0

##### removeListener()

```ts
removeListener<N>(eventName, listener): this;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L173](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L173)

Alias for `emitter.off(eventName, listener)`.

###### Type Parameters

| Type Parameter |
| --- |
| `N` _extends_ `string` \| `number` \| `symbol` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `N` | The name of the event to stop listening to. |
| `listener` | (`arg`) => `void` | The exact callback that was registered before. |

###### Returns

`this`

A reference to the `EventEmitter`, so that calls can be chained.

###### Example

```typescript
import { Command } from '@tauri-apps/plugin-shell';
const command = Command.create('node');
const listener = (error: string) => console.error(error);
command.addListener('error', listener);
command.removeListener('error', listener);
```

###### Since

2.0.0

## Interfaces

### ChildProcess

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L106](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L106)

The output collected from a child process that ran to completion.

#### Since

2.0.0

#### Type Parameters

| Type Parameter |
| --- |
| `O` _extends_ [`IOPayload`](https://v2.tauri.app/reference/javascript/shell/#iopayload) |

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `code` | `number` \| `null` | Exit code of the process. `null` if the process was terminated by a signal on Unix. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L108](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L108) |
| `signal` | `number` \| `null` | If the process was terminated by a signal, represents that signal. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L110](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L110) |
| `stderr` | `O` | The data that the process wrote to `stderr`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L114](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L114) |
| `stdout` | `O` | The data that the process wrote to `stdout`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L112](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L112) |

* * *

### CommandEvents

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L522](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L522)

The events emitted by a [Command](https://v2.tauri.app/reference/javascript/shell/#command) instance.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `close` | [`TerminatedPayload`](https://v2.tauri.app/reference/javascript/shell/#terminatedpayload) | Emitted when the child process terminated, carrying its exit code and signal. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L524](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L524) |
| `error` | `string` | Emitted when the child process could not be spawned or failed unexpectedly, carrying the error message. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L526](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L526) |

* * *

### OutputEvents

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L534](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L534)

The events emitted by the `stdout` and `stderr` streams of a [Command](https://v2.tauri.app/reference/javascript/shell/#command).

#### Since

2.0.0

#### Type Parameters

| Type Parameter |
| --- |
| `O` _extends_ [`IOPayload`](https://v2.tauri.app/reference/javascript/shell/#iopayload) |

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `data` | `O` | Emitted for each line the process wrote to the stream, or for each raw chunk when the `raw` encoding is used. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L536](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L536) |

* * *

### SpawnOptions

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L73](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L73)

Options that configure how a child process is spawned.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `cwd?` | `string` | Current working directory. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L75](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L75) |
| `encoding?` | `string` | Character encoding for stdout/stderr **Since** 2.0.0 | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L83](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L83) |
| `env?` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, `string`\> | Environment variables. set to `null` to clear the process env. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L77](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L77) |
| `processGroup?` | `boolean` | When enabled, spawns the child process in its own process group (POSIX) or job object (Windows). This allows killing the entire process tree when calling `kill()` on the child process. Useful for programs that spawn child processes, such as PyInstaller wrappers. Defaults to `false`. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L93](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L93) |

* * *

### TerminatedPayload

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L877](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L877)

Payload for the `Terminated` command event.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `code` | `number` \| `null` | Exit code of the process. `null` if the process was terminated by a signal on Unix. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L879](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L879) |
| `signal` | `number` \| `null` | If the process was terminated by a signal, represents that signal. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L881](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L881) |

## Type Aliases

### IOPayload

```ts
type IOPayload =
  | string
  | Uint8Array;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L888](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L888)

The type of the data a child process writes to `stdout` and `stderr`: a `string`, or a `Uint8Array` when the `raw` encoding is configured.

## Functions

### open()

```ts
function open(path, openWith?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L923](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/shell/guest-js/index.ts#L923)

Opens a path or URL with the system’s default app, or the one specified with `openWith`.

The `openWith` value must be one of `firefox`, `google chrome`, `chromium` `safari`, `open`, `start`, `xdg-open`, `gio`, `gnome-open`, `kde-open` or `wslview`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | The path or URL to open. This value is matched against the string regex defined on `tauri.conf.json > plugins > shell > open`, which defaults to \`^((mailto:\\w+) |
| `openWith?` | `string` | The app to open the file or URL with. Defaults to the system default application for the specified path type. |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

#### Example

```typescript
import { open } from '@tauri-apps/plugin-shell';
// opens the given URL on the default browser:
await open('https://github.com/tauri-apps/tauri');
// opens the given URL using `firefox`:
await open('https://github.com/tauri-apps/tauri', 'firefox');
// opens a file using the default program:
await open('/path/to/file');
```

#### Since

2.0.0
