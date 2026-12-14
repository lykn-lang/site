# CC correction 01 — Relay worker results and reset run state

The initial candidate used tracked diff digest
`a4642ca3a276fbb0a61bece1ad2ce342b2a8ac6ea41a1fe16bb6216c1aeb8df9`.
Actual Cobalt Playground in the in-app browser timed out after selecting
Named Exports and Compile & Run. `js/playground-sandbox.html` assigned
the worker event relay to `port.onmessage`. The actual Worker never
delivered results to that handler.

Keep the same source allowlist, exact compiler pin, opaque iframe and
compile/run worker boundary. Register `worker.onmessage` before posting
input to the Worker and forward its typed messages through the separate
parent MessagePort. Terminate the worker and release bootstrap resources on
compile failure, runtime failure, completion or Worker startup errors.
The parent deadline and run identity guards also own cancellation.

Clear both existing output panes when starting a new example or action so
the displayed JavaScript and result correspond to the chosen source.
Use the current stage for timeout feedback. Limit log messages before
sending them and capture, rather than forward, program console output.
The parent uses text rendering and its own bounds. Keep the distinction
between compile-time macros inside the worker and evaluation of generated
code on Run. Label the visible compiler version with the short revision
and keep the same full provenance in README. Specify the build command
using the native CLI from the selected revision.

Run Cobalt 0.20.4, inspect the full relay and cleanup and check
`git diff --check`. Return a new list of all-five SHAs plus an updated
tracked diff digest for root’s actual in-app replay and independent
review. Preserve the first failure in evidence and note affected rows
S03-02 through S03-10. No source stages, commits, remote actions, or
additional product features.
