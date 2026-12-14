# Arc 02 composed verification

14 December 2026. Verified source commit `e07ac5e1b5cc04cc964ffd152a3c4431e88caba7`
directly atop `a0863e48965a83591d2d9f6e003e04c24236844d`. Its four-file
diff matches independent review SHA-256
`ba7923c125a0c21a5dc9ecb662d38b74b6d22350b4a55cb1826b82578bbe5077`.
[Independent Luna review](slice01-evergreen-examples/crc-verification.md)

| Arc criterion | Composition evidence |
| --- | --- |
| Four pages build and agree on the workflow | A real Cobalt 0.20.4 build produced 22 HTML pages. Home, Tour, Reference and Quick Start contain 5, 20, 23 and 18 rendered code blocks. Cobalt’s real HTTP server returned 200 for all four paths at the correction candidate. The final prose-only build emitted identical code blocks. |
| Readers can execute the examples | Decoded actual Cobalt output. Native calls produced the expected Shape areas, pipeline `"LICHEN"`, reduction `300`, let `12`, both overload branches, contract result `6`, and `TULSA`. The unmatched Shape errors, missing and null fields, and lexical scope failures were exercised. Retested the preserved greetings, array callback, closure, cell and Option. |
| Async behavior covers real success and failure | The final displayed body printed `{ ok: true }`. A real invalid-JSON data URL triggered a parser error. A real route served by Cobalt returned HTTP 404 and the snippet propagated `Error: HTTP 404`. These three cases ran with both verified native binaries. |
| Getting Started can be followed on a fresh workspace | Executed the rendered project creation, full check, all and targeted tests, run and compile blocks with Bash and an actual fresh `my-app`. Confirmed build and dist outputs and compared normal typed JavaScript with the stripped output. Both 0.6.0 revisions passed the workflow. The final excerpt’s paths match the generated files. |
| Scope and evidence remain traceable | Source commit changes exactly the authorized four files. Site deployment workflow remains main-triggered. The standalone [audit dispositions](audit-dispositions.md) preserve open findings with re-entry conditions. |

The original compiler binary matches the compiler files at the
`904b13a5` audit pin. During the work the 0.6.x checkout advanced to
`7fb021a320762b9cfc7059081071ae29d6b7d015`. I archived that exact Git
revision into scratch and built its actual CLI using
`cargo build --offline --locked -p lykn-cli --bin lykn`. The default
sandbox blocked its real JavaScript compiler subprocess with OS error 1.
Under scoped escalation, the fresh workflow and ten rendered examples
succeeded on retry. The final changed Home/async runs reproduced on both
pins and the final prose adjustment kept those rendered bodies identical.

Local Cobalt verification used 0.20.4. The site CI pin is 0.19.8.
Remote installation and CI execution were outside this replay. The
in-app browser could not start its Node runtime after a reset and retry,
so browser visual verification is open. The actual Cobalt HTML render,
local HTTP routes and native Lykn behavior have separate evidence.
