# In-app Playground verification

Root used ChatGPT's in-app browser and a real local Cobalt 0.20.4 server.
The homepage showed Borrowings on commit `e29257f`. A repair restored
the Codex worktree path through a local alias to the existing canonical
planning checkout. The in-app bridge resumed without switching browsers.

The final Playground displayed `Lykn 0.6.x · 7fb021a3`. Real HTTP reads of
`js/lykn-browser.js`, `js/playground.js`, and
`js/playground-sandbox.html` matched the reviewed product file hashes.

| Browser check | Observed result |
| --- | --- |
| Initial candidate Named Exports | Timed out because worker events were attached to the parent port. Iteration 01 repaired the relay. |
| Default and original presets on iteration 01 | Default and Hello both printed `Hello, World!`. Types + Match printed `78.53981633974483` then `12`. Cells printed `Count: 3`. Threading printed `Sum of evens×10: 300`. |
| Scoped Let on iterations 01 and 02 | Console output `12 10` established sequential inner bindings and the preserved outer binding. |
| Named Exports on iterations 01 and 02 | The compiled pane contained `export {answer};`. The module namespace supplied `export answer = 42` even without a program log. |
| Top-Level Await on iterations 01 and 02 | Emitted code kept `await Promise.resolve(42)` at top level. The result was `42` and `export answer = 42`. |
| Compile Only on iteration 02 | Emitted `console.log("compile-only witness");`, displayed the compile-only status and removed the iframe. Compile & Run then emitted the witness once. |
| Errors and recovery on iteration 01 | An invalid binding produced a compiler error. An explicit throw produced the runtime error. A pending promise produced a five-second timeout. A valid Hello run recovered. |
| Isolation on iteration 01 | Program-visible values were `undefined undefined null` for document, window and origin. A request to the same local Cobalt server from the worker hit the network restriction. |
| Supersession on iteration 02 | A pending run showed one sandbox iframe. Selecting Hello and running it removed the pending frame, produced the new greeting, and ended with zero active frames. |

The accepted iteration 02 changed the Compile Only terminal sequence and
the final browser replay reproduced the core module behaviors. Root
correlated the actual served product hashes to the source commit. The
compiler/archive and local builds do not establish CI Cobalt 0.19.8 behavior.

An exploratory zero-argument macro defined as
``(macro example () `(console:log "macro-result"))`` and used as
`(example)` failed with `expandExpr: unexpected node type 'undefined'`
in the in-app page and with the same pinned compiler evaluated directly
under Deno. The direct bundle compiled a one-argument `twice` macro.
This observation is outside the three requested language forms and can
be revisited with a dedicated compiler fixture. The reviewer's non-blocking
timeout note records that the deadline includes runner setup before
compiler expansion starts.
