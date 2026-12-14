# site

## Playground compiler

The Playground ships the browser compiler generated from Lykn 0.6.0 at
revision `7fb021a320762b9cfc7059081071ae29d6b7d015`. The build uses Deno
2.9.6 and the revision's lockfile. The lockfile SHA-256 is
`89a16852b41ef458c283c0ec88d49f82b9a158f61f9c88df9d83692754afc8dc`.

Run these commands in a Lykn checkout at the exact revision with Deno on
your path.

```sh
cargo build --locked -p lykn-cli --bin lykn
./target/debug/lykn build --browser
shasum -a 256 dist/lykn-browser.js
```

Copy the generated `dist/lykn-browser.js` to this site's
`js/lykn-browser.js`. Both files should have SHA-256
`241a0adc2cdef59f9ec041a245a92baecc8ac615f27290d403ab6743ed47cc6e`.
Regenerate the asset when updating the compiler pin.
