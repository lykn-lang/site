# Slice 01 implementation evidence — proposed done

Assignment: `slice01-evergreen-examples/cc-prompt.md` (initial implementation), Luna 6/high. Source worktree `/Users/oubiwann/lab/lykn/site/.worktrees/site-fix-evergreen-examples`, source revision `a0863e48965a83591d2d9f6e003e04c24236844d`. Lykn source/docs pin `904b13a5a8564793f2c248461407a534db5e0a64`. Changed source paths are exactly `index.liquid`, `tour/index.liquid`, `reference/index.liquid`, and `tuck-in/index.liquid`. No source staging or commit was performed.

## Intake and contract readback

Loaded the complete issued prompt, slice plan, ledger, four source pages, arc-plan sections “Capability and authority”, “Scope and preservation” and “Verification environment”, and Arc 01 Lykn audit sections High, Medium, Low/idiom alignment and Checks that passed. Source baseline was clean on `site-fix-evergreen-examples` at the assigned revision before editing. Read Lykn skill sections Before You Do Anything, Bindings & Mutation, Functions, Types & Pattern Matching, Threading Macros, Async & Concurrency and CLI. Also read `docs/guides/09-anti-patterns.md`, required portions of `00-lykn-surface-forms.md`, Type Discipline IDs 01–05, 21–25, and CLI IDs 02–04d, 05–06. Read Cobalt CB-04, CB-10, CB-11, CB-32 and Summary Table. Some initial combined tool outputs were clipped; source pages, Cobalt sections, and Lykn CLI/type/surface-form guidance were reread in bounded ranges. Conditional `16-testing.md` inspection was not needed to explain the scaffold: its generated `test/mod_test.lykn` was read directly.

Contract readback: source scope is the four evergreen pages; Playground/browser/compiler/runtime, theme/CSS/includes, posts, language repo, publishing and disclosed LYKN-08, SITE-01 and LYKN-10 follow-ups are excluded. Cobalt writes the rendered pages, so acceptance uses the real build followed by decoding the four generated HTML bodies. Lykn `func`/`fn` boundaries require annotations; field access in thread steps is `(get :field)` while method invocation is `(:method)`. Flat sequential `let` is immutable and body-local; `bind` names a value in surrounding scope and `cell` represents mutation. Function-body match failure is a runtime throw; top-level exhaustiveness diagnostics are a distinct compiler check. The fresh-project walkthrough is grounded in a real `lykn new` scaffold and its actual Lykn test DSL. Native evidence proves only 0.6.0 behavior, not the Playground/browser compiler. Local Cobalt is 0.20.4 while CI pins 0.19.8.

Reference material: `lang/.worktrees/0.6.x/skills/lykn/SKILL.md`, `docs/guides/00-lykn-surface-forms.md`, `05-type-discipline.md`, `09-anti-patterns.md`, `15-lykn-cli.md`; `cobalt-guidelines/guides/01-cobalt-static-site-generation.md`; findings in `arc01-audit/slice01-site-examples/artifacts/lykn.md`; authority and limits in `arc02-evergreen-examples/arc-plan.md` and active `cc-prompt.md`.

## Source and rendered-page gates

- `cobalt --version` → `cobalt-bin 0.20.4`.
- Final `cobalt build` from the source worktree → `Build successful`.
- `git diff --check` → exit 0; `git diff --name-only` → exactly the four assigned pages.
- Rendered bodies were decoded from `_site/index.html`, `_site/tour/index.html`, `_site/reference/index.html`, `_site/tuck-in/index.html` with Python `html.parser` as data extraction only. Inspected the changed Home Shape/pipeline, Tour Shape/reducer, Reference let/contracts/nullable/async/overload and Quick Start scaffold/CLI blocks. Tour has ten `.tour-step` sections.
- Final source diff SHA-256: `488ce7da678fab0a99a57b91b112c0f42a3b03e8885dc0f542ef25f9fdcefac0`.

## Native Lykn evidence

CLI `/private/tmp/lykn-scoped-let-close.kOckNL/source/bin/lykn` → `lykn 0.6.0`. Deno `/private/tmp/lykn-music-theory-toolchain-99a09c7f/runtime/deno` → 2.9.6. Real scaffold: `/private/tmp/lykn-evergreen-cc/project/my-app`; extracted rendered snippets/observers: `/private/tmp/lykn-evergreen-cc/rendered/`. CLI replays ran from that project root so the actual `project.json` was discovered.

- Home Shape body plus observers: Circle(2) `12.566370614359172`, Rect(4,3) `12`; unknown tag exits 1 with `match: no matching pattern`.
- Home Explore body prints JSON string `"LICHEN"`.
- Tour standalone Shape block with observers: Circle `12.566370614359172`, Rect `12`, Point `0`; unknown tag exits 1 with `match: no matching pattern`.
- Tour reducer exact body plus observer prints `300` using the typed reducer callback.
- Reference nested get chain gives Tulsa → `TULSA`; missing-address and null-user calls print `undefined` and `null`, no `.address()` TypeError.
- Reference async body uses native `fetch` with `data:application/json,%7B%22ok%22%3Atrue%7D` → `{ ok: true }`. Invalid JSON data URL exits 1 with parser `SyntaxError` from `res.json()`. Non-OK HTTP status branch was inspected but not exercised against a local HTTP server.
- Reference grouped `describe` outputs `string: lichen`, `number: 7`; boolean input exits 1 with `describe: no matching clause for arguments`.
- `positive-double(3)` → `6`; zero and -1 each exit 1 with caller-blame precondition error. Normal compile emits `result > x` postcondition and callee-blame throw; `--strip-assertions` output omits assertion code and retains `return x * 2`.
- Reference flat let body plus observer prints `12`; a separate source referring to a let name after the body exits 1 with `ReferenceError: scoped is not defined`.
- Existing rendered Tour examples rerun successfully: greeting `Hello, World!`, closure `Hello, World!`, cell `1`, map `[ 2, 4, 6, 8, 10 ]`, Option `Duncan`.

## Fresh-project walkthrough replay

Commands ran against the real generated files with Deno on `PATH`:

- `lykn new my-app` created `test/mod_test.lykn`, `packages/my-app/mod.lykn`, `packages/my-app/deno.json`, `project.json`, plus other scaffold files. The starter matches the displayed greeting.
- `./bin/lykn run packages/my-app/mod.lykn` → `Hello from my-app!`.
- Initial `./bin/lykn fmt --check packages/my-app/mod.lykn` exits 1 and reports not formatted. `./bin/lykn fmt -w packages/my-app/mod.lykn`, followed by `./bin/lykn fmt --check packages/my-app/mod.lykn`, succeeds.
- `./bin/lykn check packages/my-app/mod.lykn` → `ok (2 top-level expressions)`. `./bin/lykn lint packages/` → no lint findings.
- `./bin/lykn test` and `./bin/lykn test test/mod_test.lykn` each pass the generated placeholder test.
- `./bin/lykn build` creates `target/lykn/build/my-app/`; `./bin/lykn dist` stages `target/lykn/dist/my-app/`.
- CLI help lists `fmt`, `check`, `compile`, `run`, `test`, `lint`, `new`, `build`, `dist`. Lykn Makefile contains `make build`; source installation uses the explicit `release/0.6.x` branch and was not run remotely.
- Typed `double` with pre/post contracts compiled normally and with `--strip-assertions` into an existing `target/lykn/`; normal output emitted checks, stripped output removed them.

## Proposed row dispositions

| Row | Disposition | Evidence and limit |
| --- | --- | --- |
| E01 | Proposed done | Rendered Home shape values and unmatched failure observed. |
| E02 | Proposed done | Rendered pipeline prints `"LICHEN"`. |
| E03 | Proposed done | Standalone rendered block supports three variants; unknown tag throws and prose/JS label are accurate. |
| E04 | Proposed done | Rendered reducer outputs 300; callback is typed. |
| E05 | Proposed done | `get` field access, `TULSA`, and absent/null short-circuit observations. |
| E06 | Proposed done | Real data URL success and actual JSON rejection. HTTP non-OK branch is inspection-only. |
| E07 | Proposed done | Grouped overload outputs, type rejection, precondition failures, emitted postcondition inspected. |
| E08 | Proposed done | Let yields 12 with dependent initializer; scope leak fails. Prose distinguishes binding stability from deep immutability. |
| E09 | Proposed done | Fresh scaffold, real format/check/lint/test/build/dist and output paths exercised. |
| E10 | Proposed done | Registry command pinned to 0.5.2; 0.6.x source branch explicit; typed strip comparison observed. No remote install. |
| E11 | Proposed done | Ten Tour steps, preserved rendered examples and all four Cobalt pages checked. Build proves 0.20.4 only. |
| E12 | Proposed done by implementer for intake/evidence only | Record and diff support independent review. CRC, ledger acceptance, retrospective and final closeout remain root/reviewer work. |

No independent acceptance claim is made. LYKN-08, SITE-01, LYKN-10, historical notes and Playground/browser verification remain outside this slice.

## Correction iteration 01 — proposed done

Assignment `cc-prompt-iteration01.md`, issued for the source diff `488ce7da678fab0a99a57b91b112c0f42a3b03e8885dc0f542ef25f9fdcefac0`. At correction start, branch/head remained `site-fix-evergreen-examples` / `a0863e48965a83591d2d9f6e003e04c24236844d`, the worktree had exactly the four authorized pages modified, and `git diff | shasum -a 256` reproduced that digest. After corrections, final source diff SHA-256 is `ba7923c125a0c21a5dc9ecb662d38b74b6d22350b4a55cb1826b82578bbe5077` by the same command. Changed source files remain exactly the original four.

### Intake and contract readback

Read the complete iteration prompt, current slice plan and ledger, and the reviewer findings embodied in that prompt. Re-read the initial prompt's authority/baseline, implementation steps 6, 8, 9, 10, and proof/return contract. Read the current Home hero greeting/comment/JS label, Tour function and closure prose, Reference let and full async blocks, and Quick Start test paragraph/tree. No source drift was found at start. Initial prompt requirements remain binding except for the async presentation replacement and root ownership of the fresh HTTP 404 check.

Readback: type checks and contracts emit by default and only disappear with explicit `--strip-assertions`. The Home JavaScript is labeled as an illustration with abbreviated checks. Reference keeps the response binding, typed URL, HTTP error guard and awaited JSON, presented as `(async` with an indented named `func`, and now prints the awaited fetch at top level. `let` remains a sequential, body-local binding. Prose changes replace semicolons with sentence boundaries. The scaffold tree explicitly identifies the files used in the walkthrough. The simplified async body changes E06's rendered program identity, so final rendered success and invalid-JSON behavior were rerun. The 0.5.2/0.6.x boundary and prior CLI workflow are otherwise unchanged.

### Focused correction evidence

- Final source rebuild: `cobalt build` with `cobalt-bin 0.20.4` → `Build successful`. `git diff --check` passed. The local build does not establish CI's Cobalt 0.19.8 behavior.
- Extracted and decoded final Reference async `<pre><code>` body from `_site/reference/index.html` into `/private/tmp/lykn-evergreen-cc/rendered/iteration01-async.lykn`. The exact displayed program, run from `/private/tmp/lykn-evergreen-cc/project/my-app` with `/private/tmp/lykn-scoped-let-close.kOckNL/source/bin/lykn` (`lykn 0.6.0`) and real Deno 2.9.6 on `PATH`, printed `{ ok: true }`.
- Appended `(await (fetch-data "data:application/json,%7B"))` to that extracted source. `lykn run iteration01-async-invalid.lykn` exited 1 with the native parser `SyntaxError: Expected property name or '}' in JSON at position 1`, originating from `res.json()`.
- After the Cobalt render and before the final tree-sentence-only edit, exact rendered Home and Tour greeting bodies ran from the same real project and each printed `Hello, world!`. The final edit touched Quick Start prose only. Root reports that it independently replayed the HTTP path against its real Cobalt-served 404 route and got the expected HTTP 404/error behavior, including the final code body. This is Root's observation, not a CC execution receipt; root retains that check's ownership and review attribution.
- A new real Lykn 0.6.0 scaffold was generated at `/private/tmp/lykn-evergreen-cc/iteration01-scaffold/my-app`. Its actual files include `project.json`, `packages/my-app/{deno.json,mod.lykn}`, `test/mod_test.lykn`, plus `.gitignore`, `LICENSE`, `README.md`, `bin/lykn`, `project.local.json`, and Git metadata. The displayed tree names the project/package/test files used in the walkthrough and now says explicitly, “The tree shows the files used in this walkthrough.” It no longer claims to list every scaffold output.
- Final content inspection confirmed the Home and Tour production-check prose names `--strip-assertions`, Home JS says “JavaScript illustration (checks abbreviated),” and async contains no `show-data`. The amended let, closure and test paragraphs use sentence boundaries instead of prose semicolons. CSS, Lykn `;;` comments, and code punctuation remain as syntax.
- The prior section's normal versus stripped typed specimen evidence is retained: it demonstrated generated type/pre/post checks in normal compilation and their removal with `--strip-assertions`. This correction changed explanation only. It is retained first-pass evidence, not claimed as freshly executed in iteration 01.

### Proposed affected-row dispositions

| Row | Iteration disposition | Basis and limit |
| --- | --- | --- |
| E06 | Proposed done | Exact final rendered data URL call and invalid JSON rejection rerun through native Lykn/Deno. HTTP 404 replay is root-owned and independently reported by root, not CC. |
| E08 | Proposed done | `let` behavior remains unchanged from the prior rendered proof. Its prose was punctuated without changing semantics. |
| E09 | Proposed done | A new real scaffold confirmed the excerpted project/package/test paths. The excerpt explicitly names its limited purpose. Prior CLI workflow evidence remains recorded above. |
| E10 | Proposed done | Home/Tour now describe default checks and explicit removal with `--strip-assertions`. Retained typed specimen proof is cited above; it was not rerun in this pass. |
| E11 | Proposed done | Home JS sketch is explicitly illustrative, changed source renders, rebuilt locally, and Home/Tour greetings reran before the final prose-only Quick Start sentence. |
| E12 | Proposed done for this pass's intake/evidence only | This addendum records iteration identity and observations. Reviewer CRC, ledger acceptance, retrospective and slice close remain root/reviewer work. |

No independent acceptance claim is made. Root owns the real 404 replay, integration, commits and final ledger disposition.
