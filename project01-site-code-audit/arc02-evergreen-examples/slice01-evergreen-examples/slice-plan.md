# Slice 01 — Repair evergreen examples

Status: closed; current assignment `cc-prompt-iteration01.md` (focused correction). Parent: [Arc 02](../arc-plan.md). Source baseline `a0863e48965a83591d2d9f6e003e04c24236844d`; Lykn pin `904b13a5a8564793f2c248461407a534db5e0a64`.

## Goal and scope

Make the broken reader examples runnable on the real 0.6.x native toolchain and replace inaccurate nearby teaching. Implementation paths are precisely the four pages in the arc plan. This slice delivers a locally committed candidate accepted by a separate reviewer; root owns commit/index and final integration. No source push, merge or deployment. Preserve existing semantic markup and ten Tour topics.

The concrete file-level design, acceptance oracles, required-reading manifest and stop conditions are in `cc-prompt.md`; the sibling ledger is the acceptance contract. Root may copy planning artifacts from the coordinator’s `/private/tmp/lykn-evergreen-plan/arc02-evergreen-examples` staging tree into this canonical directory. That transport does not change authority or source scope.

## Author readiness and applied guidance

Source inspection covered the four full pages, Makefile and `_cobalt.yml`, and Arc 01’s Lykn findings. Dedicated branch and clean baseline were checked. Cobalt CB-04 (MUST build), CB-10/11 (MUST respect processing/Liquid syntax), CB-32 (AVOID malformed frontmatter and page/layout confusion) imply a real build plus extraction of rendered code, retaining structure. Lykn Surface Forms “Bindings & Mutation” and “func” establish flat sequential `let`, typed callbacks/overloads and `~` postcondition result. Type Discipline ID-05 (SHOULD contracts) supplies positive and negative contract oracles. CLI ID-02/03/04/04b/04c/04d distinguishes compile, fmt, check, source lint, real tests, build and dist. Runtime evidence overrides the known incorrect guide claims listed in audit LYKN-03/04/10; language docs remain unchanged.

A representative design specimen was actually run through the native compiler and real Deno: typed string/number dispatch returned `string: lichen number: 7`, positive-double(3) returned 6, flat let returned 12, and `fetch-data` with typed URL, response binding, status guard and `:returns :any` returned parsed real data-URL JSON `{"ok":true}`. Specimen: `/private/tmp/lykn-evergreen-plan/design-probe.lykn`, run from its fresh `probe-app` config. Initial run outside a project failed because `/private/tmp/project.json` was absent; re-running from a real `lykn new` workspace succeeded. This is design evidence only; it does not verify delivered page bodies. CC must verify exact rendered replacements and error branches.

Readiness: source-grounded, resolved behavior and scope, applied guideline decisions, viable real check sequence and discriminating oracles are in the prompt. Local names/layout of added prose are discretionary. There are no unresolved consequential design choices; a contradiction or unanticipated compiler defect blocks the affected row and returns to coordination rather than weakening acceptance.

## Evidence and exit

Durable supporting evidence home: `artifacts/verification.md` for intake/readback and compact actual command/output records. This single record meets the reproduction need without a new harness or evidence-export system. Scratch source files, generated site and fresh projects may live under owned `/private/tmp` directories; record paths and exact commands needed to reproduce. Do not commit generated files or the scratch project.

Every ledger row needs a written disposition with scope-correct evidence. CC writes proposed closure; separate Luna reviewer reproduces and records `crc-verification.md`. Closure includes slice-to-arc bubble-up, silent-drop comparison and CDC retrospective. Root owns source/planning commits with explicit path allowlists. Five executed correction iterations maximum; each new assignment is a preserved sibling `cc-prompt-iterationNN.md`.

## Assignment history

| Date | Prompt | Predecessor | Reason | Disposition |
| --- | --- | --- | --- | --- |
| 2026-12-14 | `cc-prompt.md` | none | Initial evergreen repair assignment | superseded by iteration 01 |
| 2026-12-14 | `cc-prompt-iteration01.md` | `cc-prompt.md` | Clarify assertions and scaffold scope, simplify async display and refresh affected evidence | independently accepted |
