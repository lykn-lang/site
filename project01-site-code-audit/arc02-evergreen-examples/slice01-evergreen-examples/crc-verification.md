# Independent review — evergreen examples

Verdict: **Accept the source candidate for E01–E11. E12 remains open pending slice closure and bubble-up records.** The two first-candidate findings were corrected in iteration 01 and final presentation polish; no additional source findings remain in the reviewed scope.

## Reviewed state and evidence conditions

- Site worktree: `/Users/oubiwann/lab/lykn/site/.worktrees/site-fix-evergreen-examples`
- Base: `a0863e48965a83591d2d9f6e003e04c24236844d`
- Frozen candidate diff SHA-256: `ba7923c125a0c21a5dc9ecb662d38b74b6d22350b4a55cb1826b82578bbe5077`
- Changed source paths: `index.liquid`, `tour/index.liquid`, `reference/index.liquid`, `tuck-in/index.liquid` only.
- Toolchain personally used: native `lykn 0.6.0` at `/private/tmp/lykn-scoped-let-close.kOckNL/source/bin/lykn`; Deno 2.9.6 at `/private/tmp/lykn-music-theory-toolchain-99a09c7f/runtime/deno`; Cobalt 0.20.4.
- Cobalt build output: `/private/tmp/review-evergreen/final-site`. Rendered `<pre><code>` extraction was performed with Python `html.parser` as data extraction and written to `/private/tmp/review-evergreen/final-snippets`; those extracted rendered bodies, with only explicitly allowed observer calls for otherwise silent results, were run from a real `lykn new` project at `/private/tmp/review-evergreen/cli/my-app`.
- The specified Lykn guidance worktree currently has clean HEAD `7fb021a320762b9cfc7059081071ae29d6b7d015`, not named pin `904b13a5a8564793f2c248461407a534db5e0a64`. I inspected the requested pin with `git show 904b13a5…:Makefile` and `:Cargo.toml`: it declares workspace version 0.6.0 and the documented `make build` target invokes cargo build and copies the binary. Root separately reports building the newer tip offline; that is not my reproduced evidence.
- CI workflow pins Cobalt `0.19.8`; this review's real local site build used `cobalt-bin 0.20.4` and does not establish the CI-version build.

## Row-by-row independent disposition

| Row | Result | Reproduced evidence / limit |
| --- | --- | --- |
| E01 | Accepted | Final rendered Home Shape source plus observer: Circle(2) → `12.566370614359172`; Rect(4,3) → `12`. An unknown tagged object exited 1 with `match: no matching pattern`. Home wording no longer promises compile-time function-body exhaustiveness. |
| E02 | Accepted | Exact rendered Home pipeline ran with owned JSON text and printed `"LICHEN"`. |
| E03 | Accepted | Exact rendered standalone Tour block plus observers returned Circle `12.566370614359172`, Rect `12`, Point `0`; unknown tag exited 1 with `match: no matching pattern`. Rendered JS explicitly labels the illustration and includes the unmatched throw. |
| E04 | Accepted | Exact rendered reducer body plus result observer printed `300`. Inspected generated JS: reducer callback checks both typed numeric parameters and returns `sum + n`. |
| E05 | Accepted | Exact rendered Reference body returned `TULSA`. Added missing-address and null-user calls returned `undefined` and `null` respectively without a method-call TypeError. |
| E06 | Accepted | Final rendered async block with real Deno fetch to the data URL printed `{ ok: true }`. Replaced only the URL in a scratch copy with invalid JSON; run exited 1 with parser `SyntaxError` at `res.json()`. HTTP non-OK guard was inspected. I did not independently exercise that branch against a local HTTP server; root reports its own real Cobalt 404 check separately. No mocked fetch/service used. |
| E07 | Accepted | Exact rendered overload emitted `string: lichen` and `number: 7`; a boolean call exited 1 with `describe: no matching clause for arguments`. Contract function returned `6` for 3; zero and -1 exited 1 with precondition errors. A scratch-only function body changed to return `amount` exited 1 with the expected postcondition failure. Normal compile emitted argument/pre/post checks; `--strip-assertions` output omitted them. |
| E08 | Accepted | Exact rendered flat let body returned `12`; dependent initializer uses the earlier binding. A separate source referencing a body-local name after its `let` exited 1 with `ReferenceError`. Rendered prose distinguishes stable name bindings from mutable object/array contents and reserves `cell` for explicit mutation. |
| E09 | Accepted | Real `lykn new my-app` produced the displayed workspace/package/starter/test files and additional files. Iteration 01 now labels the tree as only the files used in the walkthrough, “not every generated file,” matching that result. The actual generated `test/mod_test.lykn` was read. Fresh-project replay: initial `fmt --check` failed as anticipated; `fmt -w` then `fmt --check`, `check`, `lint packages/`, `build`, `test test/mod_test.lykn`, `test`, `dist`, `run`, and `compile` succeeded. Build and dist outputs existed under the documented paths. |
| E10 | Accepted | Iteration 01 changes Home/Tour from automatic production stripping to explicit `--strip-assertions` wording; the final rendered pages show the corrected wording. Real CLI help lists the flag and says it strips type checks and contracts. Typed normal-vs-stripped output comparison confirmed the behavior. Quick Start names registry 0.5.2 separately and directs 0.6.x examples to `release/0.6.x`; no claim that 0.5.2 is current/latest is made. |
| E11 | Accepted | Final `cobalt build --destination /private/tmp/review-evergreen/final-site` with Cobalt 0.20.4 succeeded. Decoded final outputs contain five Home, twenty Tour, twenty-three Reference and eighteen Quick Start code blocks. Tour still has ten topic sections. Re-ran rendered greeting, function, map, closure, cell and Option examples; observed `Hello, World!`, `Hello, world!`, `[2, 4, 6, 8, 10]`, `Hello, World!`, `1`, and `Duncan`. `git diff --check` passed and changed paths stayed within the four-file allowlist. CI Cobalt 0.19.8 not run locally. |
| E12 | Pending | The implementation verification record contains intake/readback and proposed dispositions. Independent source verification is recorded here, but root still needs to record per-row final ledger states, bubble-up/arc disposition, closure, retrospective, and follow-ups before this row can be accepted. |

## First-candidate findings and correction check

1. E10: Home and Tour said checks were stripped in production without naming the opt-in flag. The source iteration 01 now says runtime checks are present by default and are removed with `--strip-assertions`; Tour also gives the explicit compile instruction. Final rendered output confirms the correction.
2. E09: Quick Start's tree previously looked complete while omitting generated files. Iteration 01 calls it an excerpt listing files used in the walkthrough; final polish says, “The tree shows the files used in this walkthrough.” Final rendered output confirms the correction.

## Limits

This review does not test the unchanged browser Playground/compiler, perform a browser-use check, build with CI's Cobalt 0.19.8, run a remote source install, or independently test the HTTP status branch. Root owns browser/integration checks. No files in the site or planning worktrees were changed, staged, committed, or deployed.

## Post-close handoff

The same independent reviewer accepted E12 by record inspection at source
commit `e07ac5e1b5cc04cc964ffd152a3c4431e88caba7` after checking the completed
ledgers, closure, composition, retrospectives and retained follow-ups. This
later acceptance closes the pending process row above.
