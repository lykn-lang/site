# Arc 02 — Repair evergreen examples

Status: closed. Depends on Arc 01 audit at planning commit `e937e6b`.

## Capability and authority

Home, Tour, Reference, and Quick Start teach executable examples and a usable fresh-project workflow against Lykn `release/0.6.x` at `904b13a5a8564793f2c248461407a534db5e0a64`. Deliver a locally committed, independently reviewed candidate on `site-fix-evergreen-examples`; root owns integration and commits. Source baseline: `a0863e48965a83591d2d9f6e003e04c24236844d`.

Operator request: “Let’s push the audit to planning, then fix the broken Home, Tour, Reference, and Quick Start examples. Same Autonomous Mode with Sol 6.1/high and Luna 6/high. Let’s tackle the Playground after that.” Audit publication is complete; this arc authorizes local implementation, review, repair, commits and closure. Source push, merge, deployment and Playground work are not authorized by this arc. Endpoint: Arc 02 close and report; Playground is the next requested topic, with its own concrete plan before execution.

Source worktree: `/Users/oubiwann/lab/lykn/site/.worktrees/site-fix-evergreen-examples`.
Planning worktree: `/Users/oubiwann/lab/lykn/site/.worktrees/planning`.

| Responsibility | Selected contributor | Ownership |
| --- | --- | --- |
| Coordination/design and retrospective | Sol 6.1, high, via the explicit Operator selection relayed by root | Arc/slice plan and assignment; root retains integrated-result authority |
| Implementation | Luna 6, high | Four allowlisted source pages and self-verification; no Git index/remotes |
| Independent review | Separate Luna 6, high context | Actual diff, contract, and real runtime/CLI reproduction; no implementation repairs |
| Integration and Git mutations | Root | Source/planning commits, integration reproduction and final report |

These are requested role settings, not evidence of otherwise unreported backend identity. Use three-contributor records: slice `crc-verification.md`; arc CRC composition plus CDC composition and retrospective records. Implementer evidence is proposed-done until independent acceptance. Five executed repair iterations maximum; preserve each issued prompt.

## Scope and preservation

Only `index.liquid`, `tour/index.liquid`, `reference/index.liquid`, `tuck-in/index.liquid` may change. Preserve semantic CSS classes, page/layout/frontmatter structure, the ten Tour topics, working greetings/cells/closure/map/Option teaching, and existing navigation. Add local article/prose/code content using the existing structure as needed. Correct inaccurate labels adjacent to repairs.

Out: Playground/browser/runtime/compiler changes, historical posts, theme/CSS/layout/includes, language repo, deployments, broad idiom modernization. Explicit retained follow-ups: LYKN-08 grouped exports and interop modernization; SITE-01 footer link; LYKN-10 language-guide discrepancies; current-version notes in historical posts. None is silently fixed here. Generic Reference syntax fragments may retain contextual dependencies when identified as fragments; the broken changed examples and added local-binding lesson must have complete runnable specimens.

## Slice breakdown and composition

1. `slice01-evergreen-examples`: deliver all four-page repairs with real program oracles and a fresh 0.6.x CLI walkthrough. One cohesive slice is appropriate because the existing audit has resolved failure causes and the diff is four static pages; the packet bounds guide sections and reserves recovery headroom. Re-slice openly if execution proves otherwise.

Arc composition: build the four pages together, extract the exact rendered changed program bodies, run the real compiler/runtime checks and fresh-project walkthrough, and verify version/prose coherence across the pages. Review actual integrated source, not just child status.

## Verification environment

Native compiler: `/private/tmp/lykn-scoped-let-close.kOckNL/source/bin/lykn` (reported version 0.6.0; compiler source pin above). Real Deno: `/private/tmp/lykn-music-theory-toolchain-99a09c7f/runtime/deno` (2.9.6). Put its directory on PATH for Lykn wrappers. Local Cobalt is 0.20.4; CI config uses 0.19.8. A local build proves 0.20.4 only; do not relabel it CI-version validation. No fake substrate, mocked fetch, replacement compiler/runtime, or Git identity edits.

## Version history

- 2026-12-14 v1.0: opened from Arc 01 findings and Operator-authorized evergreen repair scope. Playground remains a following topic; no external source publication authorized.
