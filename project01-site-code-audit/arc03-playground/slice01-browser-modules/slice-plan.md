# Slice 01 — Browser modules

## Goal, scope and delivery

Make the existing Playground compile and run self-contained Lykn 0.6.x ESM with scoped let, named exports and top-level await. Deliver to the task source worktree at `e29257fdc9ce6575bbbcbd68ad8ca5cc3f4e78c2` on `site-playground-0.6.x`. Root integrates the candidate and owns browser acceptance. This is a local accepted implementation, with publication separately gated.

The page currently lives in `playground/index.liquid`. Its inline `compileOnly` calls global `lykn.compile` and displays JavaScript. Its `compileAndRun` uses `new Function` with a captured console. `_layouts/default.liquid` loads `/js/lykn-browser.js`. Preserve the four presets and existing controls while replacing execution with real module semantics.

## Engineering decisions

Binding behavior and exact acceptance are in `ledger.md`. The exact bundle comes from root's real native `lykn build --browser` at compiler `7fb021a320762b9cfc7059081071ae29d6b7d015`. Do not patch generated compiler bytes. Root supplies artifact identity and the exact regeneration command/output path.

Root owns the sandbox/worker design. The page must retain a responsive parent UI, bound abandoned runs, prevent stale results overwriting a newer request, and recover after compile errors, runtime errors and timeouts. Module imports execute for real. Named exports are observed from an actual imported module namespace. Remote module dependencies are outside the supported self-contained program boundary.

Local discretion covers private helper names and small code placement choices within root's allowlist. Changes to runner isolation, failure/lifecycle behavior, external dependencies or source scope return to root before edits.

## Guidance applied

- Pinned Lykn skill Bindings & Mutation states surface let is sequential and body-local. The scope witness must observe both inner result and unchanged outer value.
- Pinned Lykn skill Modules requires ESM and prefers `(exports ...)`. A function wrapper cannot establish named exports.
- Pinned Lykn skill Async & Concurrency permits top-level await in ESM. Await is exercised on a local resolved promise with no fetch dependency.
- Native console is the intended compiler specimen boundary under pinned Lykn console guidance. Preserve the presets' console calls.
- Cobalt CB-04, CB-10 and CB-32 require actual rendered-site validation and unchanged frontmatter/layout semantics. Native JS checks alone do not cover Liquid output or asset copying.
- Framework ledger discipline keeps doer evidence separate from root browser reproduction and independent reviewer judgment.

## Verification and artifacts

Use native compiler checks on actual submitted specimens, real native browser bundle generation, real Cobalt output and root's in-app browser acceptance. Check bundle equality, rendered page/asset paths, all four presets, Compile Only side-effect absence, the three requested forms and failure/recovery. Unit tests are warranted only for meaningful behavior a real browser or repository gate does not already establish. No mocked/faked substrate or second compiler implementation.

Durable evidence belongs under `artifacts/` in the canonical slice after root transfers this packet. Keep one compact implementer execution record there for intake, real commands and outputs when existing logs do not suffice. Root/reviewer records link to their distinct observations and exact source revisions. Do not create duplicate payload inventories.

## Readiness and assignment history

Author inspected complete `playground/index.liquid`, `_cobalt.yml`, deployment workflow, default-layout script wiring, project plan/ledger and pinned Lykn binding/module/async sections. The baseline has four presets and only function-based execution. The recipe is source-grounded and test oracles are explicit. Readiness remains held for root's concrete runner protocol, allowlist and generated artifact details. Root completes these before dispatch and does not treat this held draft as authorization for an improvised architecture.

Current assignment is the draft `cc-prompt.md`, unissued. Preserve it once root finalizes and issues it. Record date, actual implementer/reviewer contexts, completed handoff inputs and source state here. Number any corrective assignment as `cc-prompt-iterationNN.md`, retain prior assignments and cap executed refinements at five before escalation.
