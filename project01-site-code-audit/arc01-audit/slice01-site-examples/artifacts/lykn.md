# Lykn and CLI findings

The greeting, typed callback, cell, closure and tagged-value examples run in
the covered paths. The current Tour and Reference also contain examples that
compile successfully and fail under ordinary inputs. The onboarding problem
spans the scaffold, tests and output paths. The language baseline is the
repository skill, surface forms, Core Idioms, Type Discipline and
Anti-patterns at the pinned 0.6.x revision.

The audit covers expressions, examples composed across blocks, the CLI
workflow and the site’s current teaching path. Reference fragments assume
inputs in several sections. The Tour presents ten static example pairs, and
the Playground owns live compilation.

## High severity

### LYKN-01 — Home’s Shape example fails at the reader

`index.liquid:61–72` · Example · The last clause leaves an extra closing
parenthesis. Native compile reports `unexpected ')' at 12:28` in the
extracted excerpt. Removing it in scratch produced 12.566370614359172 and 12
for the displayed circle and rectangle branches with test inputs 2 and 4×3.
Correct the delimiter and verify the whole copyable example, including the
behavior described in LYKN-03.

### LYKN-02 — Tour reduction calls an undefined JavaScript identifier

`tour/index.liquid:254–262` · Example · Bare `+` in
`(:reduce + 0)` emits `.reduce(PLUS, 0)`, which fails with
`ReferenceError: PLUS is not defined`. The 0.4.0 release post at
`posts/pure-rust-lykn-0.4.0.md:48–53` contains the same behavior under the
current compiler. The scratch replacement
`(:reduce (fn (:number sum :number n) (+ sum n)) 0)` produces 300. Use
that named-parameter pattern in the Tour. The working Playground preset
already supplies a typed reducer.

### LYKN-03 — Tour makes a compile-time exhaustiveness promise its example does not meet

`tour/index.liquid:182–206`, `index.liquid:61–72` ·
Example and language contract · Using both Tour blocks together with all
three cases returned the expected Circle, Rect and Point results. Copying
the area block on its own caused `ReferenceError: r is not defined` for a
circle, since the same compilation unit lacked the displayed Shape
declaration. In the combined example, omitting Point passed both `lykn check`
and `lykn compile` with `:any` and with `:Shape`. Calling it with Point
then threw `match: no matching pattern` in both cases. A top-level
`Option` control with a missing None arm was rejected by the compiler.
Make the sample self-contained or explicitly join the two blocks. Describe
the runtime fallback that this function demonstrates, and use an example
verified to reject a missing arm at compile time if teaching that guarantee.
Core Idioms ID-30 and Type Discipline IDs 04 and 25 describe the emitted throw.
[Type Discipline](https://github.com/lykn-lang/lykn/blob/904b13a5a8564793f2c248461407a534db5e0a64/docs/guides/05-type-discipline.md)

### LYKN-04 — Reference null-safe thread treats data fields as methods

`reference/index.liquid:220–226` · Example · Both parenthesized and bare
`:address` and `:city` stages emitted method calls with this compiler.
The published sample failed on an ordinary nested object with
`TypeError: …address is not a function`. Use `(get :address)` and
`(get :city)` with `(:to-upper-case)` for the genuine method. The scratch
probe returned `TULSA` with an address and `undefined` without one.
The tested threading example uses the same accessor form. The bare-key
example in Core Idioms ID-04 should be reconciled separately in the language
repository.
[Current threading example](https://github.com/lykn-lang/lykn/blob/904b13a5a8564793f2c248461407a534db5e0a64/examples/surface/threading.lykn)

### CLI-01 — Fresh-project walkthrough fails at the test and output steps

`tuck-in/index.liquid:117–123,198–215,241–248` · CLI workflow ·
A fresh `lykn new my-app` produced `test/mod_test.lykn`. Both
`lykn test` and `lykn test test/mod_test.lykn` passed the generated test.
The documented `lykn test test/mod.test.js` failed with file not found.
Both documented `-o dist/mod.js` variants failed because `dist/` did
not exist. Update the tree and show `lykn test test/mod_test.lykn`.
Use `lykn build` for a workspace build and `lykn dist` when staging is
the goal. These succeeded in scratch under `target/lykn/build/my-app/` and
`target/lykn/dist/my-app/`. Use stdout for the introductory compile example,
or create the destination explicitly when teaching file output.

## Medium severity

- **LYKN-05 · Reference async copy fails when called.** The snippet at
  `reference/index.liquid:262–265` compiles an argumentless `fetchData()`
  that reads an unbound `url`. Calling it reported `url is not defined`
  before any fetch. Teach an explicit typed URL argument, a response binding
  and an appropriate return type, with `async` wrapping the indented
  `func`. If teaching a complete HTTP operation, handle unsuccessful
  responses and use a deterministic sample for checks.
- **LYKN-06 · Reference skips body-scoped bindings.** At
  `reference/index.liquid:19–57`, add sequential flat `let` beside
  `bind` and `cell`. Teach `bind` for one immutable surrounding-scope
  name, `let` for a related body-local group and `cell` for deliberate
  mutation. Shadowing follows existing name rules. Both `bind` and `let`
  preserve the name-to-value binding, and objects they refer to can still
  change. Deliberately shared groups at module scope merit a short rationale.
  Coordinate the example with the Playground compiler update. [Core Idioms ID-01](https://github.com/lykn-lang/lykn/blob/904b13a5a8564793f2c248461407a534db5e0a64/docs/guides/01-core-idioms.md#id-01-bind-by-default-cell-when-mutation-is-needed)
- **LYKN-07 · Reference examples include non-executable ellipses.** At
  `reference/index.liquid:89–105`, `lykn compile` succeeds on both
  fragments and emits `return ...;` that Deno rejects. Supply small typed
  bodies for the overload and contract examples, or label them syntax
  diagrams.
- **CLI-02 · Format instructions describe a print operation as a check.**
  `tuck-in/index.liquid:161–165,211–215`. `lykn fmt file` printed
  formatted output. `lykn fmt --check file` detected the unformatted
  fresh scaffold. After `lykn fmt -w file`, the check passed. Show that
  sequence explicitly and prefer the known single scaffold path over a
  recursive shell glob in the starter recipe.
- **CLI-03 · Installation and current docs need a version boundary.**
  `index.liquid:43–45`, `tuck-in/index.liquid:79–97`. The published
  crate lookup resolved 0.5.2. The audited language guides and native
  verification are on the 0.6.x release branch. Show the applicable version
  with each install path and distinguish future forms from currently
  published commands.
- **SITE-01 · Footer skill URL is stale.** `_includes/footer.liquid:15`.
  The GitHub contents API returned 404 for the linked `assets/ai/SKILL.md`
  and found `skills/lykn/SKILL.md`. [Current main skill path](https://github.com/lykn-lang/lykn/blob/main/skills/lykn/SKILL.md)

## Low severity and idiom alignment

- **LYKN-08 · Module and interop examples can teach the current defaults.**
  `tour/index.liquid:286–292` and `reference/index.liquid:241–245`
  compile named inline exports. Prefer top-level `(exports ...)` as shown
  in the current development update and provide or identify the imported
  companion file. At `reference/index.liquid:273–275`, replace the
  `js:eval` arithmetic demo with an operation that needs JS interop.
  Anti-patterns ID-31 explicitly discourages dynamic evaluation.
- **LYKN-09 · Explain which examples assume prior state.**
  `index.liquid:94–99` compiles to a pipeline with unbound `data`
  and `transform`. Provide small owned input or label it as a fragment.
  `tour/index.liquid:111` can teach that a captured binding remains
  stable while data referenced through it may change. `index.liquid:60`
  advertises 15 live examples while the Tour contains ten static pairs.
- **LYKN-10 · The two current language guides need a small follow-up.**
  `skills/lykn/SKILL.md:124` says “bind for all values” while lines
  174–177 give scoped `let` its current role. Anti-patterns ID-38 lists
  bare `let` as kernel-only while the release compiler supports scoped
  surface `let`. The verified nested-get issue in LYKN-04 is a third
  guide discrepancy.

## Historical and contextual examples

The origin post's explicitly described PoC source uses dotted kernel syntax
that the current reader rejects. The 0.2.0 macro import example compiles with
the displayed `utils.lykn` file placed next to the application. Release
posts cover the progression from browser shim and kernel-like syntax to
surface forms, DOM mutation, native tooling and testing. The 0.4.0 reducer
merits a current-version note. The 0.5.0 publishing-era commands are shown
as release history. The 0.6.0 update demonstrates grouped exports and the
expected `parseint-radix` warning. The apparel snippet is a design excerpt
with an external module dependency. Preserve that context when teaching
from these examples.

## Checks that passed

- Native CLI ran the Home and Tour greetings and the Tour closure and map.
- The Home and Tour cells produced the stated update.
- The Tour Option example ran and printed the selected name.
- The historical 0.1.0 greeting and 0.3.0 cell snippets still ran.
- Fresh scaffold run, check, lint, tests, build and dist worked on 0.6.x.
