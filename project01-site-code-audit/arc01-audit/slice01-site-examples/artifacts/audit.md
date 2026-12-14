# Lykn site code audit

14 December 2026. Site revision `a0863e48965a83591d2d9f6e003e04c24236844d`
and language guidance revision `904b13a5a8564793f2c248461407a534db5e0a64`.
The evergreen pages contain several examples that fail when copied. The largest
gap is between current native Lykn and the compiler and runner shipped in the
Playground. The release archive provides useful historical context, including
examples that need a version note if readers try them with the current compiler.

- [Lykn, Quick Start and historical examples](lykn.md)
- [JavaScript displays and the Playground](javascript.md)
- [Coverage by source block](coverage.tsv)
- [Exact site revision](https://github.com/lykn-lang/site/tree/a0863e48965a83591d2d9f6e003e04c24236844d) and [current Lykn idiom guides](https://github.com/lykn-lang/lykn/tree/904b13a5a8564793f2c248461407a534db5e0a64/docs/guides)

## Verification

Cobalt 0.20.4 built a clean Git archive of the site into 22 HTML pages. Source
inventory reconciled with all 120 rendered `<pre>` elements. The Playground
contributes one initial input and four presets. Inline forms, command labels and
surrounding claims were reviewed in context. The exact site SHA also has a
successful GitHub Pages workflow using the CI pin Cobalt 0.19.8.
[Deployment run](https://github.com/lykn-lang/site/actions/runs/42323493084)

| Material | Count | Evidence |
| --- | ---: | --- |
| Lykn and historical Lisp source | 76 | 73 compiled as extracted and the macro import example compiled with the displayed companion file. The Home example and the historical PoC fragment failed the current reader. Deno parsed 72 of the 74 successful outputs, counting the contextual macro example. Both emitted syntax errors were Reference ellipses. |
| Displayed JavaScript | 24 | Deno 2.9.6 parsed 23. The prose example with a literal `{ ... }` failed as expected for a placeholder. |
| Shell recipes | 18 | Bash parsed all 18. The current CLI recipes were exercised on a fresh scratch project. Toolchain installation and publishing commands received syntax checks. |
| HTML | 2 | Both parsed in HTML mode. The script fragments rely on their historical host environment. |
| Diagrams, scaffold tree and output placeholders | 5 | Inspected in their page context. The printed starter tree is stale. |

The native binary reports 0.6.0 and was built from `fe14d206`. Its compiler
sources, package sources and dependency manifests match `904b13a5` in the
checked paths. Use the audited branch SHA to reproduce the guidance and
the same compiler source to reproduce the runs. The cargo registry reported
`lykn-cli` 0.5.2 as the current published version on the audit date.
[Published crate](https://crates.io/crates/lykn-cli/0.5.2)

Runtime evidence includes exact displayed programs for greetings, closures,
array callbacks, cells, tagged data and the starter app, plus focused probes
for contextual snippets. Used an actual Cobalt localhost build in the in-app
browser to exercise the Playground. Runtime tests did not install production
toolchains, publish packages, access external application data or replay old
release compilers. The archived excerpts were assessed against the current
toolchain with their version context preserved.

## Follow-up order

1. Fix the broken evergreen copies and CLI walkthrough. Confirm each
   advertised result from a fresh starter project or a runnable example file.
2. Align the browser compiler with a declared language revision. Teach scoped
   bindings once the website can execute the example, and document the
   execution environment for modules and async code.
3. Refresh Reference examples and label simplified JavaScript and fragments.
   Keep historical material dated and add precise notes where the current
   compiler differs.
4. Add a site check that builds with the Cobalt pin and compiles and runs
   the examples specifically designated as runnable. Keep conceptual
   fragments explicitly labelled. Source runnable examples from checked Lykn
   files so the website and tests share the same code.
