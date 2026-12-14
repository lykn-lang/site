# CC assignment — Playground browser modules

This draft becomes executable only when root completes the concrete handoff section and marks it issued in `slice-plan.md`. Execute one bounded implementation pass for `project01-site-code-audit/arc03-playground/slice01-browser-modules`. Return evidence and candidate changes to root for separate Luna review. You are not alone in the codebase. Preserve others' changes and adjust to concurrent work rather than reverting it.

## Ownership and concrete handoff

The Operator selected Luna 6/high implementation and a separate Luna 6/high review within Autonomous Mode. Root owns architecture, generated compiler build, browser UI acceptance, all Git index/commit operations and canonical planning mutations. Your source mutation allowance is held until root lists exact paths here. Do not edit the compiler repository, heading commit, historical posts, theme, unrelated source, canonical planning or remote.

Root must fill before issue

- Exact allowed paths and generated bundle source path/digest.
- Native browser generation recipe, CLI and Deno versions, output path and provenance file fields/home.
- Final sandbox/worker protocol, allowed module boundary, timeout, cancellation, output/message bounds, stale-run handling, namespace observation and cleanup policy.
- Exact real Cobalt build command, temporary build destination/serve owner and effective source revision.

## Required reading and intake

Read this prompt, `slice-plan.md` and `ledger.md` fully. Read `arc-plan.md` Capability and endpoint, Stable inputs and ownership, and Boundaries and unresolved handoff inputs. Read the entire current `playground/index.liquid` and root's final runner design. Read `_layouts/default.liquid` for script order and `_cobalt.yml` for output rules. Before dependent edits, record actual branch/revision/dirty state, complete loaded ranges and a short contract readback in the allowed slice `artifacts/` execution record. Resolve missing/conflicting binding material with root, then proceed under existing authority.

Use the installed collaboration-framework and relevant JavaScript/domain instructions. Exact local guidance is at `/Users/oubiwann/Library/Application Support/ChatGPT-Profiles/personal/codex-home/skills/`. Required relevant Cobalt content is `cobalt-guidelines/guides/01-cobalt-static-site-generation.md` CB-04, CB-10, CB-32. Required pinned Lykn content is `/Users/oubiwann/lab/lykn/lang/.worktrees/0.6.x/skills/lykn/SKILL.md` sections Bindings & Mutation, Modules, Async & Concurrency, plus the immediately preceding native-console boundary paragraph. Those sections establish scoped groups, real ESM, preferred exports and self-contained await. Any additional required skill dependency is loaded completely within its declared scope before affected work.

## Implementation spine

1. Revalidate clean baseline `e29257fdc9ce6575bbbcbd68ad8ca5cc3f4e78c2` on `site-playground-0.6.x`, preserve root's exact generated `js/lykn-browser.js` bytes, and write the authorized provenance fields from actual generation evidence. Do not claim the version string proves the revision pin.
2. In `playground/index.liquid`, retain all four examples, existing source/JS/console areas and the Compile Only/Compile & Run controls. Replace the function-constructor execution path with root's selected real ESM runner. Keep compile errors distinct from runtime errors and show useful messages in the existing output areas. Small copy additions may identify the compiler pin and self-contained execution boundary. Follow the public-prose constraint.
3. Implement the supplied isolated runner lifecycle within exact allowed paths. Compile Only must never execute submitted code. A run imports a fresh module and completes only after module evaluation, including top-level await. Preserve actual named exports and make the namespace witness visible to the acceptance path. Fresh requests retire previous runs, reject stale messages and release owned workers/object URLs/frames according to root's design.
4. Exercise actual compiler/browser build and real Cobalt gates. Provide native-valid specimens for S03-04/05/06 and failure cases. Do not invent a mock DOM, worker, CLI, compiler or substitute external behavior. Root performs actual in-app browser acceptance.
5. Self-review final diff and return exact changed paths, source revision, real commands/exits/results, provenance digest, row dispositions and any unverified claims. No Git identity changes, commits, push or deployment from this implementation context.

## Acceptance and return

Every S03 row in `ledger.md` is binding. The implementer may attest completion, while final acceptance awaits the named independent review and root browser observations. Do not silently defer a requirement or adopt a weaker execution boundary to pass the checks. If platform behavior defeats the supplied design, report concrete evidence, affected rows and options to root before dependent changes. Keep the existing implementation scope small and without external dependencies.

Return to root with this prompt identity, intake evidence location, actual source state, changed paths, per-row evidence and unresolved risks. A valid program must succeed after compile/runtime/timeout errors. Static review and runtime observation complement each other and retain their separate limits.

## Issued architecture and allowlist

This section settles the held handoff fields above. The heading is already
committed at `e29257fdc9ce6575bbbcbd68ad8ca5cc3f4e78c2`. The source
allowlist is `playground/index.liquid`, `js/playground.js`,
`js/playground-sandbox.html`, `js/lykn-browser.js`, and `README.md`.
Write implementation evidence in owned scratch and give root its path.
Root owns canonical planning, the browser, the Git index and source commits.

Copy the exact generated `lykn-browser.js` from
`/private/tmp/lykn-evergreen-verify.nw7TRr/lang-7fb021a3/dist/lykn-browser.js`.
Its SHA-256 is `241a0adc2cdef59f9ec041a245a92baecc8ac615f27290d403ab6743ed47cc6e`.
The exact language revision is `7fb021a320762b9cfc7059081071ae29d6b7d015`.
Root used its native `lykn 0.6.0` with `lykn build --browser`, Deno
2.9.6, and the source revision's unmodified lockfile (esbuild 0.27.4 and
astring 1.9.0). Record how to rebuild and check the asset in README.
Show the pin unobtrusively on Playground. Use the pinned guidance via
`git show 7fb021a3:skills/lykn/SKILL.md` if the language branch moves.

Keep the existing page and four presets. Add small Scoped Let, Named
Exports and Top-Level Await presets for copyable examples. Preserve native
host console logging. Use a deferred module controller at `/js/playground.js`
after the layout's compiler script, verifying execution order with the real
page. Extract the editor/control behavior into that file. Compile through
the bundle's real `lykn.compile`. Compile Only creates no execution
context. Clear prior program results on compile/run actions so failures
and compile-only output cannot read as fresh execution. Keep Compile and
Run buttons and the existing code areas. Use only necessary UI copy.
Suggested copy for the boundary is “Run self-contained modules here.”

For each Run, create a hidden iframe from the static sandbox file with
only `sandbox="allow-scripts"`. Use a per-run MessageChannel delivered
by the parent to that exact iframe after load. In the iframe accept the
channel and string code only from its parent. Give the frame a restrictive
CSP with `default-src 'none'`, `connect-src 'none'`, and only the
inline bootstrap and blob script/worker allowances needed for execution.
Create a **classic** Worker from a Blob within that opaque frame, then
dynamic-import a second Blob containing the compiled ES module within
the Worker. The iframe's Worker owns code execution and receives a
string, never injected HTML. Actual in-app proof of this arrangement
returned `null: 42` from a genuine imported module namespace and awaited
export. The module Worker bootstrap from the opaque iframe failed to
start, so use the proven classic bootstrap with dynamic module import.

Handle log/info/warn/error with text-only messages. Keep console lines and
values bounded (100 lines and 2,000 characters per rendered line is a
reasonable bound). On module import resolution, report named-export
keys and small primitive values from the actual module namespace.
An export-only example `answer = 42` must produce a visible result
even if the program emits no console logs. Use safe bounded formatting
and no insertion as HTML. An import rejection gives a Runtime error.
Constructor/worker failure should give a meaningful message. Five seconds
is the run deadline. On completion, error, timeout, or supersession,
remove the frame and close its channel. Keep a single active run.
Dispose of worker/module Blob URLs and terminate the Worker as appropriate.
Short stale-run guards should prevent earlier log/error messages from
overwriting new output. The iframe/Worker boundary separates execution
from the page DOM and network fetch is outside this runner's supported
scope. Avoid broader security claims.

Root runs Cobalt from the exact source worktree using `cobalt build
--destination <owned scratch path>` and `cobalt serve --no-watch --host
127.0.0.1 --port <owned local port>`. The local Cobalt is 0.20.4
and CI pins 0.19.8. Use the native CLI/real Deno for specimens and
static checks before freeze. Keep the evidence distinction between build,
native behavior and root's actual in-app verification. Send the source
freeze and SHA-256 of `git diff --binary` when prepared. Include the
versioned compiler asset and untouched pre-existing site content in
scope review. No source push or deployment.
