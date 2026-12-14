# JavaScript displays and Playground findings

The displayed JavaScript is generally readable and parses. The evergreen code
pairs often simplify guards or error paths, which matters where those details
are the point of the lesson. The Playground executes the four bundled presets
and the initial input, and has a clear version gap with the native compiler.

The boundary under review includes generated and illustrative JavaScript in
the Home, Tour, starter guide and posts, plus the Playground’s use of the
checked-in compiler bundle. The vendor bundle was exercised through the site
entry point. Its internals, dependency security and unrelated site JavaScript
are outside this example audit.

## High severity

### JS-01 — Browser compiler and runner fall behind the advertised language

`_layouts/default.liquid:16`, `playground/index.liquid:95–119`,
`js/lykn-browser.js` · App boundary · At the audited site commit, the
checked-in browser bundle last changed in `7e34733`. The in-app browser
verified five success cases and three failures on a real Cobalt build.

| Playground exercise | Outcome |
| --- | --- |
| Initial editor content and Hello preset | Both printed `Hello, World!` |
| Types + Match | Printed `78.53981633974483` and `12` |
| Cells | Printed `Count: 3` |
| Threading | Printed `Sum of evens×10: 300` |
| Sequential surface `let` | Produced malformed JavaScript containing `let base(20, total, base + 22) = total`. Run showed a syntax error. Native compile and run printed 42. |
| Top-level `await` | Compiled to JavaScript containing top-level await. Run showed a syntax error because the code is evaluated in an ordinary function. Native compile and run printed 42. |
| Named `(exports answer)` | Browser output called `exports(answer)` and Run reported that exports was undefined. Native compile emitted a valid ES module export. |

Build and test the browser compiler from a declared Lykn source revision.
Give the runner explicit semantics for supported code when module syntax or
async execution is required. If the runner remains limited to function-body
JavaScript, explain that limit next to Run and report unsupported syntax
clearly. Add a scoped binding example to the browser acceptance checks.

## Medium severity

### JS-02 — Paired samples can misrepresent runtime checks and matching

`index.liquid:21–39`, `tour/index.liquid:45–69,147–171,182–206` ·
Example and output relationship · The greeting illustration leaves out
the native return guard and elides the type error message. The Shape
constructor illustration elides checks, and the Tour’s match illustration
returns zero for any unrecognized tag. The real compiled matching sample
throws on an unmatched pattern. Generate the companions from the same
checked example or label their simplifications explicitly. Explain that
production assertion stripping requires the `--strip-assertions` option.

### JS-03 — Playground reports output from the synchronous console call

`playground/index.liquid:110–119` · Runner scope · Run intercepts
`console.log` and renders the collected lines immediately after invocation.
The code path has no await for asynchronous completion and no capture or
rendering path for other console methods. If async examples are added, test
their successful output and error path in the real browser. Choose an
execution context consistent with the boundaries the site describes.

### JS-04 — An article’s placeholder is displayed as ordinary JavaScript

`posts/building-the-safety-net-part-ii.md:37–45` · Example ·
`async function fetchUser(id) { ... }` failed Deno’s JavaScript parser.
It is an intentional skeleton in a discussion of obvious comments. Label
the block as abbreviated or put the placeholder in a comment so the
displayed code parses.

## Coherence and checks

- Simple greetings and the starter app have readable JavaScript companions.
- The dominant distinction is illustrative JavaScript versus literal emitted
  output. The historical release posts can continue to illustrate their
  earlier compilers while evergreen tutorials identify the behavior readers
  can reproduce now.
- Deno parsed 23 of 24 displayed JavaScript snippets with its real formatter.
- The two HTML code examples passed structural parsing. They include scripts
  that assume their historical libraries or DOM.
- The Cobalt output retained the reviewed Markdown code blocks and all five
  browser inputs.
- The compiler asset loaded from the Cobalt build and compiled all five
  existing inputs. Playgrounds for modules and async need the exercise cases
  in JS-01.
