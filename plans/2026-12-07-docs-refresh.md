# Plan: Refresh Tauri docs and the 22 tauridoc-* skills (December 2026 crawl)

Status: done. Updated: 2026-12-07.

## Validation Commands

- `uv run verify/verify_skills.py` — checks A–E; target `0 errors, 0 warnings`
- `python3 tools/refresh.py diff tmp/docs-new` — must report `changed 0` after Task 2
- `uv run verify/routing.py prepare` + router agent + `uv run verify/routing.py score` — target ≥ 97.1% (168/173)
- `grep -rn '1\.77\.2' skills --exclude-dir=references` — must be empty after Task 4

## Goal

Bring `docs/` and all `skills/tauridoc-*` up to date with https://v2.tauri.app as crawled on 2026-12-07, following `REFRESH-DOCS.md` steps 5–9, and prove with layers 1–3 that no skill states a fact the new docs contradict.

Facts from the diff (Step 3 already done, crawl in `tmp/docs-new`, `DONE { x: 173 }`, no failures) [code-trace]:

- 173 → 173 pages, 0 added, 0 removed, **107 changed**. 105 have real text changes (not only GitHub `#L<n>` source links).
- All 22 skills own at least one changed page.
- Stale statements found by `grep` so far (more expected in the review):

| Skill | Stale | New docs |
|---|---|---|
| `tauridoc-updater` SKILL.md:21 | Rust 1.77.2 | Rust 1.94 |
| `tauridoc-plugins-system` SKILL.md:56 | Rust 1.77.2 | Rust 1.94 (every plugin page) |
| `tauridoc-window-ui` `examples/tray/tray.js:21` | `menuOnLeftClick: true` | `showMenuOnLeftClick: true` |
| `tauridoc-debugging` `examples/linux-webkit-nvidia-workaround.rs:6` | bare `std::env::set_var` | wrapped in `unsafe {}` (Rust 2024) |
| `tauridoc-ipc` | wrong `State` type → runtime panic | `invoke` fails at runtime; async + borrowed args need `Result` |
| `tauridoc-cli` | — | new env var `TAURI_SIGNING_PRIVATE_KEY_PATH` |
| `tauridoc-plugins-system` | — | new `notification:allow-remove-listener`, `clipboard-manager:allow-write-secret` |
| `tauridoc-plugins-network` | — | localhost doc now `Builder::new(9527)`; http doc `reqwest::get(...).await?` |

Changed lines per skill (source-link noise removed) [code-trace]:

| Lines | Skill | Pages |
|---|---|---|
| 1487 | plugins-storage | 9 |
| 1346 | plugins-system | 13 |
| 805 | plugins-mobile | 10 |
| 707 | config | 1 (`reference/config.md`, line map stale) |
| 511 | window-ui | 10 |
| 338 | plugins-network | 7 |
| 315 | js-api | 5 |
| 315 | plugins-desktop | 14 |
| 182 | updater | 2 |
| 139 | plugin-development | 4 |
| 98 | testing | 3 |
| 74 | ipc | 3 |
| 57 | cli | 2 (`reference/cli.md`, line map stale) |
| 50 | distribute | 5 |
| 45 | frontend | 3 |
| 38 | security | 6 |
| 28 | migration | 1 |
| 22 | setup | 3 |
| 12 | resources | 2 |
| 7 | debugging | 2 |
| 2 | code-signing | 1 |
| 2 | architecture | 1 |

## Keep

- `verify/manifest.json` page ownership (no pages added or removed).
- `verify/routing_eval.json` questions (no pages added or removed).
- `references/` stay byte-identical copies of `docs/`; never hand-edited.
- Skill names, folder layout, `AUTHORING_BRIEF.md` rules, description limit 1024 chars, SKILL.md under 500 lines.
- Trigger words in descriptions that go beyond the docs (e.g. "vs Electron").

## Remove / Add

- Changed: 107 pages in `docs/`, `docs/_urls.md`, the matching files in `skills/*/references/`.
- Changed: `docs/TOC.md` descriptions where a page's content moved.
- Changed: `verify/verify_skills.py` `VALIDATOR` path (the hard-coded plugin cache hash `ad30d62cd52a` no longer exists, so the script crashes with `ModuleNotFoundError: quick_validate`).
- Changed: `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` version `1.0.0` → `1.1.0`, so installed copies pick up the refresh.
- Changed: `REFRESH-DOCS.md` — validator path note, where plans live, lessons from this run.
- Add: `plans/` folder (this file). Removed at the end: `tmp/docs-new`, `tmp/*.diff`, `tmp/*.txt`, `tmp/crawl.log`.

## Design

- **Plan location.** `docs/` is crawl output: `refresh.py apply` deletes every non-crawled `.md` under it (`tools/refresh.py:51`) and check A fails on it (`verify/verify_skills.py:55`). Plans go in `plans/`.
- **Validator path.** Point `VALIDATOR` at the stable marketplace copy `~/.claude/plugins/marketplaces/claude-plugins-official/plugins/skill-creator/skills/skill-creator/scripts`; fall back to the newest `cache/claude-plugins-official/skill-creator/*/…` if missing. With this path the current tree gives `0 errors, 0 warnings` [code-trace].
- **Green commits.** After Task 2 the references change, so check E (provenance) can fail for skills whose examples quote changed code until their skill task lands. Task 2 is green on checks A–D; the E list it prints is the input for Tasks 3–6. Each later task makes E clean for its own skills.
- **Agent groups for skill updates** (Step 7, at most 2–3 heavy skills per agent, prompt from `REFRESH-DOCS.md` Step 7, run in parallel within a task):

| Task | Agent | Skills |
|---|---|---|
| 3 | a | plugins-storage |
| 3 | b | plugins-system |
| 3 | c | plugins-mobile, plugins-network |
| 4 | d | config, cli (regenerate line maps) |
| 4 | e | window-ui, js-api |
| 4 | f | plugins-desktop, updater, plugin-development |
| 5 | g | testing, ipc, distribute |
| 5 | h | frontend, security, migration, setup |
| 5 | i | resources, debugging, code-signing, architecture |

- **Known doc bugs** (Step 7 hot spots). Each agent re-checks the doc-bug notes of its skills against the new page and removes a note only when upstream fixed it: Qwik and WebdriverIO JSON, updater Channel snippet, clipboard crate name in the migration guide, Stronghold default permissions without `remove`. Early look: the migration guide still says `tauri-plugin-clipboard` at lines 150/170 but `tauri-plugin-clipboard-manager` at 293–305 [code-trace].

## Tasks

One task = one commit; review option B (peer review after every 3 tasks).

### [x] Task 1: Fix the verify script validator path

#### Steps:

1. [x] Change `VALIDATOR` in `verify/verify_skills.py` to the marketplace path with a glob fallback to the newest cache copy.
2. [x] Run verify on the current (old) tree — `0 errors, 0 warnings`.

#### Verification & Tests

- `uv run verify/verify_skills.py` → `0 errors, 0 warnings`.

### [x] Task 2: Apply the crawl, sync references, update TOC

#### Steps:

1. [x] `python3 tools/refresh.py apply tmp/docs-new`.
2. [x] `python3 tools/refresh.py sync` — 107 reference files updated, 0 removed.
3. [x] Update `docs/TOC.md` with the Step 6 prompt from `REFRESH-DOCS.md` (changed pages only; no adds or removes). Focus on the pages with large changes: `reference/config.md`, `reference/cli.md`, the JS plugin references, `learn/window-menu.md`, `develop/tests/mocking.md`, `plugin/upload.md`, `plugin.md`, `develop/calling-rust.md`, `distribute/flatpak.md`.
4. [x] Save the list of check E failures to `verify/out/e-after-sync.txt` for Tasks 3–5 — 7 `[E]` errors: frontend `examples/sveltekit/svelte.config.js`, plugin-development `examples/guest-js/permissions.ts`, plugins-network `examples/http-reqwest.rs`, resources `examples/read-resource.rs`, testing `examples/mocks/{invoke-spy.test.ts,windows.test.ts,shell-execute-mock.ts}`.

#### Verification & Tests

- `python3 tools/refresh.py diff tmp/docs-new` → `changed 0`.
- `uv run verify/verify_skills.py` → no `[A]`, `[B]`, `[C]`, `[D]` lines.
- `git diff --stat -- docs/TOC.md` shows only description edits (no `# <path>` header changes).

### [x] Task 3: Update the plugin skills with the largest changes

Agents a, b, c in parallel: plugins-storage, plugins-system, plugins-mobile, plugins-network.

#### Steps:

1. [x] Run each agent with the Step 7 prompt, giving it its skills, `verify/out/refresh_diff.json` and `git diff HEAD~1 -- skills/<skill>/references`.
2. [x] Each agent: Rust version 1.77.2 → 1.94; platform-support columns re-copied from `## Supported Platforms` and `plugin.md`; new permissions in permission tables; new JS API members and signatures; examples re-copied verbatim.
3. [x] Read each agent report; check the diffs by hand for one changed fact per skill.

#### Verification & Tests

- `uv run verify/verify_skills.py` → 0 errors, 0 warnings for these 4 skills.
- `grep -rn '1\.77\.2'` in the 4 skills → empty (plugins-desktop is Task 4).
- `grep -rn 'allow-remove-listener\|allow-write-secret' skills/tauridoc-plugins-system/SKILL.md` → both present.

### [x] Task 4: Update config, cli, window-ui, js-api, desktop, updater, plugin-development

Agents d, e, f in parallel.

#### Steps:

1. [x] Agent d regenerates the line maps: `grep -n '^### ' references/reference/config.md`, `grep -n '^###' references/reference/cli.md`; adds new config keys, CLI flags and `TAURI_SIGNING_PRIVATE_KEY_PATH`.
2. [x] Agent e: `menuOnLeftClick` → `showMenuOnLeftClick` in `examples/tray/tray.js`; menu changes from `learn/window-menu.md`; tray/menu/window/dpi/app/path JS API changes.
3. [x] Agent f: updater Rust version and JS API, desktop plugin changes, `plugin.md` matrix, mobile plugin dev changes.
4. [x] Spot-check 5 line-map entries in config and cli by hand against `grep -n`.

#### Verification & Tests

- `uv run verify/verify_skills.py` → 0 errors, 0 warnings for these 7 skills.
- `grep -rn 'menuOnLeftClick' skills/tauridoc-window-ui/examples` → empty.
- Line-map spot-check: 6/6 by hand (config WindowConfig 3135, TrayIconConfig 2970, NsisConfig 2213; cli bundle 423, icon 2338, capability 2999); agent script checked 42 + 39 entries, 0 wrong.

### [x] Task 5: Update the 11 skills with small changes

Agents g, h, i in parallel.

#### Steps:

1. [x] Agent g: testing (mocks example), ipc (`State` wrong-type text, async `Result` rule, calling-rust/frontend changes), distribute (flatpak, AUR, NSIS quote fix).
2. [x] Agent h: frontend (SvelteKit, Vite), security, migration (clipboard crate note), setup.
3. [x] Agent i: resources, debugging (`unsafe { set_var }` in `examples/linux-webkit-nvidia-workaround.rs`), code-signing, architecture.

#### Verification & Tests

- `uv run verify/verify_skills.py` → `0 errors, 0 warnings` for the whole tree.
- `grep -n 'unsafe' skills/tauridoc-debugging/examples/linux-webkit-nvidia-workaround.rs` → present.

### [x] Task 6: Routing test (layer 2)

#### Steps:

1. [x] `uv run verify/routing.py prepare`.
2. [x] Run a fresh router agent with the Step 8 layer 2 prompt (reads only `verify/out/catalog.md` and `verify/out/queries.json`).
3. [x] `uv run verify/routing.py score`.
4. [x] For each miss: ambiguous question or missing trigger word? If a description changes (≤ 1024 chars), run `prepare` again, run a fresh router on the new catalog, then `score` the new picks (`score` reads only `picks.json`).

#### Verification & Tests

- Score ≥ 97.1% (168/173); no new misses compared with the baseline misses.
- `uv run verify/verify_skills.py` → 0 errors, 0 warnings (descriptions still valid).
- Commit only if descriptions changed; otherwise record the score in Decisions.

### [x] Task 7: Content review (layer 3)

4 review agents, 5–6 skills each, Step 8 layer 3 prompt. Reviewers are fresh agents that did not write the skill updates.

#### Steps:

1. [x] Group 1: plugins-storage, plugins-system, plugins-mobile, plugins-network, plugins-desktop.
2. [x] Group 2: config, cli, js-api, window-ui, updater, plugin-development.
3. [x] Group 3: ipc, testing, security, distribute, code-signing, resources.
4. [x] Group 4: setup, frontend, migration, debugging, architecture.
5. [x] Collect every fix as `old -> new` with the proving reference; record the count in Decisions.

#### Verification & Tests

- `uv run verify/verify_skills.py` → 0 errors, 0 warnings.
- If any description changed: `uv run verify/routing.py prepare`, a fresh router on the new catalog and queries only, then `uv run verify/routing.py score` with the new picks.
- Hand-check 5 random reported fixes against their reference.

### [x] Task 8: Version bump, docs, clean up

#### Steps:

1. [x] Version `1.0.0` → `1.1.0` in `.claude-plugin/plugin.json` and both entries of `.claude-plugin/marketplace.json`.
2. [x] `REFRESH-DOCS.md`: validator path note in Prerequisites; plans live in `plans/`, never in `docs/`; Lessons: link-only changes (`#L<n>`) inflate the diff, compare with source links removed; new baseline routing score.
3. [x] `rm -rf tmp/docs-new tmp/crawl.log tmp/full.diff tmp/counts.txt tmp/norm.txt`; close crawler sessions (`agent-browser session list`).
4. [x] Set this plan to `done`.

#### Verification & Tests

- `uv run verify/verify_skills.py` → 0 errors, 0 warnings.
- `claude plugin validate .` → `Validation passed`. The installed copy updates after `/plugin` update + `/reload-plugins` (user step).
- `git status` clean after commit.

## Decisions

- Plan stored in `plans/`, not `docs/`, because `docs/` is crawl output (see Design) [code-trace] — agent.
- No manifest or routing-question changes: diff reports 0 added, 0 removed [code-trace] — agent.
- Task 2 commit is green on checks A–D only; E can fail until Tasks 3–5 [inferred] — agent.
- Review option B (peer review after Tasks 1–3, 4–6, 7–8) — user default from CLAUDE.md.
- TOC: 27 descriptions rewritten by an agent that did not read `skills/`; no headers changed [code-trace+agent-check] — agent.
- Check E misses some stale examples: `examples/tray/tray.js` still passes with `menuOnLeftClick`, because 80% of its lines still match. Layer 3 review is required, not optional [code-trace] — agent.
- Task 3 agents found doc conflicts and recorded them in the skills: notification guide says actions are mobile only but the JS reference documents desktop actions; sql pages disagree on `AppConfig` vs `App` base dir; biometric is Full support on macOS but the setup only covers mobile; the `biometricCipher` example declares `const options` twice; the upload JS examples use `progress` as a running total. Stronghold's missing `remove` permission is still a doc bug [code-trace+agent-check] — agent.
- Task 4: updater doc-bug note removed (upstream fixed `let mut started` and `.run(...)`); new doc conflicts recorded: `plugin.md` text says biometric is Android/iOS but its matrix says macOS Full support; Android JNI example uses `#[no_mangle]`, iOS FFI uses `#[unsafe(no_mangle)]` [code-trace+agent-check] — agent.
- Task 4 started while Codex reviewed Tasks 1–3, because it touches other skills; review fixes go in follow-up commits — agent.
- Codex review of Tasks 1–3 (msg-002): 4 findings, all accepted and checked by hand — routing re-score must re-run the router; JSDoc line removed from `plugins-mobile/examples/nfc.ts` (comment deleted instead of a TS annotation, to keep doc lines verbatim); `AUTHORING_BRIEF.md` skill-creator path fixed; global `1.77.2` check moved to after Task 4 [code-trace+agent-check] — peer + agent.
- Task 5: SvelteKit example replaced (`svelte.config.js` -> `vite.config.ts`, as in the new docs); doc-bug notes kept: Qwik JSON missing comma, WebdriverIO `package.json` quote and specs path; clipboard note narrowed to the summary lists (L150/170), the code section is fixed upstream [code-trace+agent-check] — agent.
- TOC core-permission counts ("around 37 App ...") are one higher than the `core:` rows (36). Kept: the old TOC used the same counting (33 vs 32 rows) and says "around" [code-trace] — agent.
- Routing (Task 6): run 1 = 171/173 (98.8%); 4 of 5 baseline misses now pass. New miss `distribute/rpm.md` (RPM GPG signing -> code-signing) was a missing trigger: added `.rpm (GPG signing, TAURI_SIGNING_RPM_KEY)` to the distribute description (998 chars). Run 2 after fresh `prepare` + new router = 172/173 (99.4%). Remaining miss `learn.md` (tutorials -> setup) is ambiguous and was in the baseline; kept. New baseline 99.4% [code-trace] — agent.
- Content review (Task 7): about 1,700 claims checked by 4 fresh agents, 34 statements fixed in 18 files; 0 in config, cli, security, resources, plugins-network, plugins-desktop. No description changed, so no routing re-run. Hand-checked 5 fixes (fs `delayMs` default 2000, shell `processGroup`, webview `zoomHotkeysEnabled`, cross-compiled signing needs an external tool, iOS device "connected via network"): all match the references [code-trace+agent-check] — agent.
- Task 8: also deleted `tmp/real.diff` (a crawl diff that the TOC agent wrote; regenerable) — agent.
- Codex review of Tasks 4–8 (msg-006): 5 findings, all checked and applied. (1) plugins-mobile and plugins-desktop descriptions were cut by YAML at an unquoted ` #[cfg(...)]` (1000 -> 857 and 980 -> 923 chars; bug older than this refresh): quoted. New check B in `verify_skills.py` fails when the parsed description differs from the file text. (2) config: new `desktopTemplate` variables are Deb/RPM only. (3) testing: doc comment "Terminated ... resolve the promise" marked stale. (4) ipc description: `Manager::state panics` restored. (5) Unescaped `|` in table code spans: Codex found 1, a script found 3 more (cli `spm|xcode`, `json|toml`, architecture grep) — all escaped as `\|`. Routing run 3 (fresh router, full descriptions): 172/173 (99.4%), same `learn.md` miss [code-trace+agent-check] — peer + agent.
- Codex (msg-009): the first YAML guard compared raw text and rejected valid quoted, folded and multiline descriptions. Replaced with Codex's check: error only when the description is a plain scalar that contains ` #`. Tested: passes all 22 skills and 4 valid YAML forms, still fails the two old cut descriptions [code-trace+agent-check] — peer + agent.
- Plan approved as written — user.
- Version bump to `1.1.0` — user (accepted recommendation).
- Page changes, reference sync and TOC edits go in one commit (Task 2) — user (accepted recommendation).

## Deferred

- `tauridoc-cli` cheat sheet writes `plugin new <NAME>`; the reference argument is `<PLUGIN_NAME>` (`cli.md:1909`). Cosmetic, left as is.
- Docs-only conflicts that the skills now state but cannot fix (upstream): notification actions mobile-only vs desktop buttons; sql base dir `AppConfig` vs `App`; biometric macOS support without macOS setup; `biometricCipher` example declares `const options` twice; upload JS examples use `progress` as a total; autogenerated permission prefix `enable-` vs `allow-` in `writing-plugin-permissions.md:79`; Stronghold default permissions without `remove`. Worth an upstream issue to tauri-apps/tauri-docs.
