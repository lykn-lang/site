# Compile and run in the Playground worker

The pinned compiler evaluates macro bodies during compilation.
`packages/lang/expander-core.js:631` builds a JavaScript function for
those bodies. The isolation boundary therefore covers compile time as well
as module evaluation. This decision supersedes the controller-compile
step in the initial assignment. Other scope and row contracts still apply.

The parent fetches the exact same-origin vendor asset as text, then passes
the compiler text, editor source and compile/run intent into its isolated
frame over the per-run handshake. A classic Worker inside the frame loads
the compiler from a Blob using `importScripts` and calls its real
`lykn.compile`. The frame's isolated CSP allows Blob scripts and the
compiler's function construction. The parent never compiles or evaluates
the submitted source. Compile Only returns JavaScript and ends the
worker lifecycle. Compile & Run additionally imports the generated module
and observes the actual namespace. Keep the same timeout, result and
cleanup behavior across both actions. Compile-time macro execution is part
of compilation. Compile Only skips evaluation of the emitted program.
