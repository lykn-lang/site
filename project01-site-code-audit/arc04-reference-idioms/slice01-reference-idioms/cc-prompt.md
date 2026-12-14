# CC assignment — Reference idioms and footer skill link

Implement this slice in `/Users/oubiwann/lab/lykn/site/.worktrees/site-reference-idioms`, branch `site-reference-idioms`, clean base `224ba25b174226433dbf2ee484d3b0948c99d251`. You are the assigned Luna 6/high implementer under Operator-authorized Autonomous Mode. You are not alone in the codebase. Preserve others' changes, report conflicting drift and never revert unrelated work.

## Outcome, ownership and authority

Own edits only in `_includes/footer.liquid` and `reference/index.liquid`. Deliver the footer destination repair and two Reference entry replacements below. Root owns canonical planning, index/commits, real final Cobalt checks and integrated acceptance. Do not mutate Git state, config, identity, remote, release posts, compiler source, Playground, CSS, assets or unrelated examples. Return implementation and self-check evidence to root. A separate Luna reviewer independently accepts the work. Local commits are the endpoint; no publication authority is conferred.

## Required-reading manifest and intake

Before editing, read required-full this prompt, sibling `slice-plan.md` and `ledger.md`, plus both complete source files at the baseline above. Required-section: parent `arc-plan.md` sections Capability and endpoint, Stable inputs and ownership, Binding design and validation; pinned `/private/tmp/lykn-evergreen-verify.nw7TRr/lang-7fb021a3/docs/guides/09-anti-patterns.md` complete ID-01, ID-02, ID-31 and ID-40 sections; same pinned `docs/guides/01-core-idioms.md` complete ID-07 and ID-08 sections. The pinned source state is `7fb021a320762b9cfc7059081071ae29d6b7d015`.

Required-section: `/Users/oubiwann/Library/Application Support/ChatGPT-Profiles/personal/codex-home/skills/cobalt-guidelines/guides/01-cobalt-static-site-generation.md` CB-12, CB-13 and CB-32, to preserve shared layout/include roles and avoid accidental generated-output/config changes. Framework source if needed is `/Users/oubiwann/Library/Application Support/ChatGPT-Profiles/personal/codex-home/skills/collaboration-framework/knowledge/engineering-methods/guides/07-implementation-prompt-authoring.md`, Required reading and CC intake section. Its intake obligations apply.

Record loaded extents, any gaps and a compact source-cited contract readback in your execution return. Recover truncated output. No extra receipt file is required. Reference-only: original audit `project01-site-code-audit/arc01-audit/slice01-site-examples/artifacts/lykn.md` in canonical planning, SITE-01 and LYKN-08. Missing required text or consequential conflicting drift blocks dependent edits and returns to root.

## Binding changes and worked recipe

1. In `_includes/footer.liquid`, replace only the stale SKILL href `https://github.com/lykn-lang/lykn/blob/main/assets/ai/SKILL.md` with `https://github.com/lykn-lang/lykn/blob/main/skills/lykn/SKILL.md`. Root verified the current skill and existing Guides target using the real GitHub contents API. Preserve labels, Guides href and surrounding markup.

2. In the Reference ES Modules entry, teach `import` and `exports`. Update the heading accordingly. Replace the fragment using `./lib.js` and inline `export` with two complete, separately labelled copyable code bodies. Put grouped exports first in `math.lykn`:

```lykn
(exports add offset)

(bind offset 40)

(func add
  :args (:number a :number b)
  :returns :number
  :body (+ a b))
```

`main.lykn`:

```lykn
(import "./math.js" (add offset))

(console:log (add offset 2)) ;; → 42
```

Use existing syntax-highlight spans and the established entry/stack styling. Explain briefly that both files live in one directory and the import names compiled `math.js`. Show the simple shell recipe:

```sh
lykn compile math.lykn -o math.js
lykn compile main.lykn -o main.js
deno run main.js
```

The observable result is 42. No repo companion files are required because the page provides both complete bodies. Root compiled/executed this exact pair with the pinned compiler and real Deno. Do not advertise direct `lykn run main.lykn`, whose staging omits this ad hoc sibling math.js. The explicitly authorized compile-two-files plus execution of generated JS recipe governs this scoped teaching despite the Lykn skill's broad CLI-only preference. No formatting/linting of generated output is requested.

3. Replace the complete Reference `js:` namespace example using unbound x and `js:eval` with this owned-data example:

```lykn
(bind labels (obj :empty null :active "lichen"))

(console:log (js:eq (get labels :missing) null)) ;; → true
(console:log (js:eq (get labels :empty) null))   ;; → true
(console:log (js:eq (get labels :active) null))  ;; → false
```

Explain that `js:eq` compiles to JS loose equality, and comparison with null deliberately matches both null and undefined. The absent property yields JS undefined, `:empty` stores null and `:active` has a value. Keep the explanation narrow so it does not teach loose equality as the general default. Root's real pinned compilation/runtime of this object/get body yielded true, true, false without warnings. An earlier Map candidate warned about an unused binding and is not the selected body.

Binding preservation: retain page classes, section arrangement, other examples and footer structure. Local discretion covers concise prose and whitespace around the new labelled bodies. No new dependencies or product flows apply. If an example or rendering fails, report the actual output and repair within this contract; do not silently weaken expected behavior.

## Applied guidance and proof

| Guidance | Decision and reason | Observable proof |
| --- | --- | --- |
| Pinned core idioms ID-07 SHOULD and ID-08 MUST | Named grouped exports and named ESM import give a complete public module lesson | Both real compiled files execute together and log 42 |
| Pinned anti-patterns ID-40 SHOULD-AVOID, ID-01 and ID-31 | Restrict js: to a genuine nullish interop need, remove eval and unowned variables | Missing/null/present cases log true/true/false; static removal scan |
| Cobalt CB-12/13 and CB-32 | Preserve page layout/include plumbing and hand-authored source markup | Real Cobalt build and rendered Reference/footer inspection by root |
| Operator verification discipline | Real compiler/runtime and static diff, no replacement harness | Commands, exits, warnings and exact observations recorded |

## Self-check and return

Recheck source state before editing. After edits, inspect `git diff --check`, exact two-path diff and changed-path list against the pinned base. Extract the exact new page snippets into a fresh temporary directory and compile them with `/private/tmp/lykn-evergreen-verify.nw7TRr/lang-7fb021a3/target/debug/lykn`; run generated JS with `/private/tmp/lykn-music-theory-toolchain-99a09c7f/runtime/deno`. Expected module output is exactly 42; interop output is true, true, false on separate lines. Check diagnostics, including absence of new warnings. These cases distinguish working sibling imports from an unresolved module and deliberate nullish equality from strict equality. Do not create mocks, fake CLIs/services, a substitute runtime or a second implementation.

Root runs the final real Cobalt build and inspects rendered snippets/labels/instructions, footer link and page presentation. That check remains pending until observed, regardless of self-check success. Return paths changed, concise change rationale, commands/exits/outputs, reading/readback, any deviations or limitations and proposed S04 row dispositions. Preserve the original assignment. Corrections receive numbered sibling prompts and stop after five iterations for escalation. Independent review, root integrated acceptance, closure/bubble-up and CDC retrospective remain required.
