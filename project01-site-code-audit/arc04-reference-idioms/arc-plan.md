# Arc 04 — Reference idioms and footer skill link

- project `project01-site-code-audit`
- status closed at local source commit `e942b5d`
- depends-on accepted/deployed source `224ba25b174226433dbf2ee484d3b0948c99d251`
- blocks SITE-01 and remaining Reference portion of LYKN-08 disposition
- related Arc 02 evergreen repairs, Arc 03 Playground pin, historical release posts

## Capability and endpoint

Repair the footer's stale skill URL and finish the Reference module/interop teaching. The Operator requested this bounded follow-up in the same Autonomous Mode, with Sol 6.1/high coordination, Luna 6/high implementation and separate Luna 6/high review. Root owns integration, final checks, Git operations and acceptance. Endpoint is local Arc 04 closure, composition check and retrospective. Source publication, deployment and later arcs require separate authority.

The existing project uses arc wrappers for these follow-ups; this compact arc keeps that convention and has one execution slice, `slice01-reference-idioms`. It preserves older release posts as historical snapshots. No source edits outside `_includes/footer.liquid` and `reference/index.liquid` are authorized.

## Stable inputs and ownership

Source `/Users/oubiwann/lab/lykn/site/.worktrees/site-reference-idioms`, branch `site-reference-idioms`, clean base `224ba25b174226433dbf2ee484d3b0948c99d251`. Canonical planning `/Users/oubiwann/lab/lykn/site/.worktrees/planning` at `ff0d044`. This `/private/tmp/lykn-reference-plan` packet is a staging area only; root integrates it into canonical planning. Coordinator owns only this packet and makes no source, Git, canonical planning or remote mutations.

Verification uses existing Playground Lykn revision `7fb021a320762b9cfc7059081071ae29d6b7d015`, native binary `/private/tmp/lykn-evergreen-verify.nw7TRr/lang-7fb021a3/target/debug/lykn`, Deno `/private/tmp/lykn-music-theory-toolchain-99a09c7f/runtime/deno`, and local Cobalt 0.20.4. CI uses Cobalt 0.19.8; do not equate the versions or trigger remote CI.

## Binding design and validation

Footer SKILL points to `https://github.com/lykn-lang/lykn/blob/main/skills/lykn/SKILL.md`, preserving the existing Guides link. Root already checked both targets through GitHub contents API.

Reference teaches top-level grouped `(exports add offset)` with copyable `math.lykn` and `main.lykn` bodies, the named `(import "./math.js" (add offset))`, and a concrete 42 result. Show explicit compilation of both files then `deno run main.js`. Root proved that recipe. Direct `lykn run main.lykn` does not carry the ad hoc sibling JS file into staging and must not be advertised for this example.

Replace the complete unbound `js:typeof`/`js:eq`/`js:eval` block with the warning-free object/get example in the slice prompt. Missing property, stored null and present value produce true, true and false. This is genuine ID-40 nullish interop; general equality remains the surface `=` default. Root tried Map too, but object/get avoids an unused-binding warning and keeps teaching simpler.

Use real compilation/runtime, real Cobalt build and rendered output inspection. No mocks, fake CLIs, fake services, substitute harnesses or Git identity changes. Required closure includes independent slice review, integrated rendered Reference/footer composition, scope diff, per-row dispositions, bubble-up and CDC retrospective. Five correction iterations maximum before escalation.

## Project bubble-up for root to integrate

Add Arc 04 to the roadmap and set the current Autonomous endpoint to this arc. Record SITE-01 and LYKN-08 as entering this arc while preserving Arc 01/02 historical evidence. At close, account for the existing Tour contribution and the newly repaired Reference contribution before claiming all LYKN-08 resolved. Preserve LYKN-10 and other remaining findings explicitly, and keep historical posts unchanged. Project P01-05/P01-06 composition/disposition and Operator project acceptance remain distinct obligations.

## Version history

- 2026-12-14 v1.0 — Operator-authorized follow-up prepared against deployed base 224ba25. Root's real module and object/nullish probes supply the implementation oracle.
