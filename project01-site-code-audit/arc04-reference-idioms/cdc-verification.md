# Arc 04 composed verification

Base `224ba25b174226433dbf2ee484d3b0948c99d251`. Final patch SHA-256
`5fe0bfe915367f739a5afd19c3f78a88a78be13b228859f1f8e1f5dc856760fb`
covers only `_includes/footer.liquid` and `reference/index.liquid`.

GitHub's contents API confirmed the exact current skill and guides paths.
Cobalt 0.20.4 built the candidate, with the repaired skill link present
on all 22 pages that use the site footer. I inspected Reference in the
in-app browser. The final edit shortened prose, and the rendered code
blocks were byte-for-byte identical across both builds.

From the final rendered Reference, I extracted the two Lykn module files,
the command block and the nullish interop body. With the existing 0.6.x
pin `7fb021a320762b9cfc7059081071ae29d6b7d015` and Deno 2.9.6, the displayed
compile-and-run recipe printed `42`. The emitted `math.js` contained
`export {add, offset};`. The interop sample printed `true`, `true`, and
`false` in that order. The source comparison for `posts/` was empty.

The build uses the local Cobalt 0.20.4. GitHub Pages uses Cobalt 0.19.8.
The [independent review](slice01-reference-idioms/crc-verification.md)
records its separate build and native replay.
