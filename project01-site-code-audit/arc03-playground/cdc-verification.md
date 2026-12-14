# Arc 03 composed verification

The source commit is `224ba25b174226433dbf2ee484d3b0948c99d251` and the
compiler pin is `7fb021a320762b9cfc7059081071ae29d6b7d015`.
Exact source hashes for the controller, sandbox and vendor bundle
matched the actual HTTP responses from Cobalt. The independent reviewer
rebuilt the site and separately regenerated the pinned compiler bundle
from an exact Git archive. Both copies had SHA-256
`241a0adc2cdef59f9ec041a245a92baecc8ac615f27290d403ab6743ed47cc6e`.

The reviewed controller and sandbox handled real browser execution on
`http://127.0.0.1:18141/playground/`. The observed shadowing result,
native ESM namespace value and top-level await matched their expected
results. Compile Only returned compiled JavaScript and ended its worker
lifecycle. A subsequent Run produced the console effect. A newer run
replaced a pending run and cleared its iframe. The executed iteration 01
replay also covered the default, original presets, failure recovery and
opaque worker boundaries. Iteration 02 retained the same compiler and
preset bodies and received a focused browser replay.

The source recipe in README gained explicit Cargo and compiler invocation
commands at integration. Root checked the four unchanged product file
hashes against the independent final witness before committing. The
README clarification uses the same source pin, lockfile and verified
asset digest. Local Cobalt used 0.20.4 and deployment CI pins 0.19.8.

- [Independent source and build review](slice01-browser-modules/crc-verification.md)
- [Observed browser behavior and limits](slice01-browser-modules/artifacts/in-app-verification.md)
