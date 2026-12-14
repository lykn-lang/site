# Arc 03 retrospective

The initial browser failure came from wiring the Worker result handler to
the frame's parent port. Native compilation and a successful Cobalt build
could both pass with the relay broken. The actual Playground timed out
and independent source review identified the same incorrect event target.
Future runner reviews should trace each message on its real event target
and include a small browser execution before interpreting a build as
evidence of working controls.

The compiler pin and lockfile made the browser artifact independently
reproducible. A real substrate probe clarified that the opaque frame
needed a classic Worker bootstrap and could still dynamically import a
native module. Source inspection also showed that Lykn executes macro
code at compile time, so the worker boundary now covers both phases.
Separating the browser prototype, committed asset, and actual rendered
application made the scope of each check visible.
