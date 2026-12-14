# CC correction 02 — Finish Compile Only on the terminal event

In-app replay of iteration 01 passed the default and all seven presets.
Independent review found that the parent retired a Compile Only run as
soon as it received the compiled JavaScript. The worker sends its terminal
`done` immediately afterward and the frame uses that event for explicit
cleanup. Make the parent keep the frame and channel until `done` for
Compile Only, then display its compile-only result and retire the run.
The emitted program must still be evaluated only on Compile & Run.

Keep the same pinned compiler, scope and worker boundary. Apply only this
lifecycle fix. Rebuild and check the actual files and return every source
file SHA-256. Root repeats the Compile Only and runtime observations
in the in-app browser. The separate Luna reviewer verifies the terminal
cleanup and final source identity. Preserve prior attempts and evidence.
