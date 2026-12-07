# @tauri-apps/plugin-cli

Source: https://v2.tauri.app/reference/javascript/cli/

Parse arguments from your Command Line Interface.

## Interfaces

### ArgMatch

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L18](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L18)

The resolution of a single CLI argument match.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `occurrences` | `number` | Number of occurrences | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L28](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L28) |
| `value` | `string` \| `boolean` \| `string`\[\] \| `null` | string if takes value boolean if flag string\[\] or null if takes multiple values | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L24](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L24) |

* * *

### CliMatches

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L48](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L48)

The resolved matches of the CLI arguments and, if any, its matched subcommand.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `args` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, [`ArgMatch`](https://v2.tauri.app/reference/javascript/cli/#argmatch)\> | The matched arguments, keyed by argument name. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L50](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L50) |
| `subcommand` | [`SubcommandMatch`](https://v2.tauri.app/reference/javascript/cli/#subcommandmatch) \| `null` | The matched subcommand, or `null` if no subcommand was invoked. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L52](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L52) |

* * *

### SubcommandMatch

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L36](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L36)

The result of matching a subcommand of the CLI definition.

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `matches` | [`CliMatches`](https://v2.tauri.app/reference/javascript/cli/#climatches) | The argument matches of the subcommand, resolved the same way as the parent command’s matches. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L40](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L40) |
| `name` | `string` | The name of the matched subcommand. | **Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L38](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L38) |

## Functions

### getMatches()

```ts
function getMatches(): Promise<CliMatches>;
```

**Source**: [https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L77](https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/cli/guest-js/index.ts#L77)

Parse the arguments provided to the current process and get the matches using the configuration defined [`tauri.cli`](https://tauri.app/v1/api/config/#tauriconfig.cli) in `tauri.conf.json`

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`CliMatches`](https://v2.tauri.app/reference/javascript/cli/#climatches)\>

A promise resolving to the parsed CLI matches.

#### Example

```typescript
import { getMatches } from '@tauri-apps/plugin-cli';
const matches = await getMatches();
if (matches.subcommand?.name === 'run') {
  // `./your-app run $ARGS` was executed
  const args = matches.subcommand?.matches.args
  if ('debug' in args) {
    // `./your-app run --debug` was executed
  }
} else {
  const args = matches.args
  // `./your-app $ARGS` was executed
}
```

#### Since

2.0.0
