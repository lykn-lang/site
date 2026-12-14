# CC correction iteration 01 — truthful checks and compact async example


Assignment: `project01-site-code-audit/arc02-evergreen-examples/slice01-evergreen-examples/cc-prompt-iteration01.md`. Predecessor: `cc-prompt.md`. Role/model: Operator-selected Luna 6/high implementation, with separate Luna 6/high review and Sol 6.1/high coordination. Root retains index, commits, integration and remotes.

## State and inherited contract

Correct the remaining E08/E10/E11 presentation findings in the frozen four-page candidate with digest `488ce7da678fab0a99a57b91b112c0f42a3b03e8885dc0f542ef25f9fdcefac0`, based on source commit `a0863e48965a83591d2d9f6e003e04c24236844d`. The async simplification also changes E06’s displayed executable body and therefore requires fresh E06 behavior checks. Root supplies/confirms the digest recipe and frozen source identity at handoff. Do not invent a hash algorithm or assume unchanged bytes after another contributor’s edits.

Source: `/Users/oubiwann/lab/lykn/site/.worktrees/site-fix-evergreen-examples`, branch `site-fix-evergreen-examples`. Canonical slice: `/Users/oubiwann/lab/lykn/site/.worktrees/planning/project01-site-code-audit/arc02-evergreen-examples/slice01-evergreen-examples`.

You are not alone in the codebase. Preserve others’ changes. Revalidate worktree/branch/current assignment and source drift before editing. Source write allowlist remains exactly `index.liquid`, `tour/index.liquid`, `reference/index.liquid`, `tuck-in/index.liquid`. Update only existing slice evidence/closing records for this pass. No other source, theme, includes, historical posts, browser/Playground, language/compiler changes, Git index, commits, remotes, publication or deployment. Preserve semantic markup/CSS classes and prior behavior. No fake substrate, mocks, replacement CLI/service/harness or Git identity changes.

The initial prompt’s resolved contracts, acceptance oracles, pins, scope and return obligations remain binding except for the explicit async display replacement below. Root has already independently replayed exact rendered candidate code for ten repaired examples, the useful greetings/cell/map/closure/Option cases, the real fresh-project workflow and a real Cobalt-served HTTP 404. These are root observations eligible for reviewer-approved retention, not CC execution receipts or final independent acceptance.

## Required reading and intake

1. **Required-full:** this prompt, current `slice-plan.md`, current slice `ledger.md`, and the applicable independent reviewer findings supplied at issue.
2. **Required-section:** initial `cc-prompt.md`, “Outcome, authority and baseline,” implementation steps 6, 8, 9, 10, and “Proof method and return.” The existing language/Cobalt requirements apply to the changed work. Reload those required sections if no longer reliably in context, including Surface Forms functions/async-relevant skill sections and CLI ID-05.
3. **Required-section:** actual source Home hero greeting/comment/JS label at current lines 19–40, Tour function prose at current line 45 and closure paragraph, Reference let paragraph and entire async example, Quick Start test paragraph. Read surrounding content needed to preserve markup and semantics. Line numbers identify the frozen candidate and may move.
4. **Reference-only:** unchanged earlier evidence and wider audit findings. Do not expand scope from them.

Append actual loaded extents, source state and a concise contract readback to existing `artifacts/verification.md`. Recover any truncated required reads. The readback should connect explicit assertion stripping, illustrative JS, async response/error preservation and prose-only punctuation to E08/E10/E11 and the affected E06 rerun. A reading receipt cannot replace a real check.

## Corrections

1. **Explicit assertion stripping (E10/E11).** Home `index.liquid:21` currently says “Type-checked at dev time, zero-cost in production,” and its JS comment at lines 30–31 says “Runtime checks in dev, stripped in production.” Tour `tour/index.liquid:45` repeats this automatic-production implication. Replace these with direct statements that checks are emitted by default and removed when compiling with `--strip-assertions`. Recommended Home source comment: `;; Runtime checks by default. Remove with --strip-assertions.` Recommended JS comment: `// Runtime checks are removed with --strip-assertions.` Recommended Tour prose: “Type annotations compile to runtime checks. Compile with --strip-assertions to remove type checks and contracts.” Preserve code highlighting/escaping. No environment-mode mechanism should be implied.

2. **Home JS sketch label (E11).** Change the Home greeting’s `compiled javascript` label to identify an illustration with abbreviated checks, e.g. `JavaScript illustration (checks abbreviated)`. Its `TypeError(/* ... */)` and simplified body are an instructional sketch. Preserve the actual Lykn greeting and Quick Start’s verified flag demonstration.

3. **Preferred async presentation (E06 affected, E11).** Use a standalone `(async` line, with the named `(func ...)` indented inside it. Keep the typed URL, `:returns :any`, real response binding, unsuccessful-response guard/error message and awaited JSON result. Remove `show-data`. Print the awaited fetch directly at top level, retaining the same deterministic data URL and visible `{ ok: true }` answer. Source shape:

```lykn
(async
  (func fetch-data
    :args (:string url)
    :returns :any
    :body
    (bind res (await (fetch url)))
    (if (not res:ok)
      (throw (new Error (template "HTTP " res:status))))
    (await (res:json))))

(console:log
  (await (fetch-data "data:application/json,%7B%22ok%22%3Atrue%7D")))
;; → { ok: true }
```

The coordinator ran this exact source shape with the pinned real CLI/Deno from a real scratch project and observed `{ ok: true }`. This is design evidence. Re-run the exact final rendered body after applying HTML spans. No helper or behavior replacement is needed.

4. **New prose punctuation (E08/E11).** Replace semicolons in newly authored/amended source prose paragraphs with sentences or commas. Known frozen occurrences: Reference let explanation (“inside one body; initializers…”), Tour closure explanation (“can still be mutated; use…”), and Quick Start test explanation (“mod_test.lykn; the CLI…”). Inspect all added/amended paragraphs in the four-page diff for other prose semicolons. Keep CSS style delimiters, HTML entities, JS statement punctuation, Lykn `;;` comments and shell/code punctuation unchanged. This is a scoped wording correction, not a global character replacement.

## Focused proof and return

- Run a real local Cobalt 0.20.4 build, extract/decode the affected rendered blocks, and inspect the changed prose/labels on all four pages. This is not CI 0.19.8 reproduction. Check that every modified production-check claim names the flag, the Home JS is called illustrative, the async block has no `show-data`, and amended prose paragraphs no longer contain prose semicolons.
- Run the exact newly rendered async program through pinned native Lykn `904b13a5` / binary `/private/tmp/lykn-scoped-let-close.kOckNL/source/bin/lykn` with real Deno `/private/tmp/lykn-music-theory-toolchain-99a09c7f/runtime/deno` on PATH, from a real project config. Expect `{ ok: true }`. Recheck invalid-JSON rejection. Recheck the real unsuccessful-HTTP response through root’s real Cobalt-served 404 route (coordinate its actual port/path), preserving error text `HTTP 404`. Do not substitute a fake fetch or canned Response. An unavailable existing server requires root to provide/restart the real substrate, not a simulated success.
- Re-run the unchanged Home/Tour greeting bodies if their surrounding HTML was edited, expecting `Hello, world!`. For assertion behavior, root’s pinned normal-versus-`--strip-assertions` evidence may be retained if the reviewer confirms the specimen and toolchain remain unchanged. The repair changes explanatory text, not that compiler behavior. Do not claim it was freshly re-executed unless it was.
- Run `git diff --check`, inspect the explicit four-file diff, and verify unchanged scoped-let meaning, real JSON/error behavior and existing build/onboarding commands. Preserve prior evidence with its original source identity. Reviewer decides retention for unaffected E01–E05/E07–E10 runtime/workflow claims. New rendered-source identities and changed E06 need fresh observations.

Return assignment identity and current source/digest state, per-affected-row proposed disposition, actual fresh commands/exits/outputs, retained-evidence references with their limits, changed file list, and any unresolved findings. Append this pass to existing evidence/closing records. Do not erase first-pass failures, call root reproduction your own, or mark independent acceptance. Root performs commits and separate reviewer acceptance. This is executed refinement pass 01 only after issuance; the existing five-pass cap remains unchanged.

## Remaining review finding and HTTP check ownership

The separate Luna reviewer confirmed the E10 assertion-copy error and one E09
scaffold issue. The Quick Start tree omits generated Git, metadata and wrapper
files while presenting itself as complete. Introduce it as the files used in
this walkthrough or include the omitted files. Keep the real `test/mod_test.lykn`
and package paths. Reconcile the resulting rendered tree against a freshly
generated workspace and report which files the excerpt intentionally shows.

Root owns the fresh HTTP 404 check after freeze against a real Cobalt listener.
The implementer runs the new rendered body with the data URL, plus invalid JSON
rejection. Use the earlier root HTTP verification only as first-candidate
evidence. Keep the native host console in the copyable examples. The newer
0.6.x guide points routine package-based programs to the optional, unpublished
`@lykn/consl`. Adding that dependency would change the fresh-workspace exercise.
