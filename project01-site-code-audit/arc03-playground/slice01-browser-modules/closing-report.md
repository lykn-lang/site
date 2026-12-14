# Slice 01 close — Browser modules

The exact compiler artifact was independently reproduced. The Luna
reviewer accepted the final runtime files. Root exercised the Cobalt
Playground directly in the in-app browser, including the three requested
forms, existing presets, Compile Only, execution failures and replacement
of a pending run. The final source is local commit `224ba25`.

Iteration 01 recovered the misrouted worker events and corrected the
output and timeout states. Iteration 02 waited for the terminal worker
event to complete Compile Only and explicitly dispose of its worker.
Root confirmed that the compiled output was present, the program did
not emit console output during Compile Only, and a subsequent Run
executed it once. The compiled programs execute inside a worker owned
by an opaque sandbox document.

- [Accepted ledger](ledger.md)
- [Implementer evidence](artifacts/implementation.md)
- [Independent review](crc-verification.md)
- [In-app observations](artifacts/in-app-verification.md)
