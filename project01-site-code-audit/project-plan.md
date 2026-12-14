# Project 01 — Audit and repair examples on the Lykn site

- project: `project01-site-code-audit`
- status: active (Arc 02 closed, Playground next)
- depends-on: pinned Lykn 0.6.x source and real native toolchain
- blocks: acceptance of repaired evergreen site teaching
- related: later Playground work; historical release posts; Lykn guidance follow-ups

## Purpose and definition of done

Assess the code readers encounter on the published site against the current `release/0.6.x` toolchain and Lykn guidance. Record reproducible defects and idiom changes. Repair the authorized evergreen reader path with real native-toolchain checks, independent review and local integration evidence. Treat release posts as historical sources with their own version context.

The original audit remains an independently useful deliverable. The Operator expanded the project on 2026-12-14 to repair Home, Tour, Reference and Quick Start, then tackle the Playground. This expansion does not authorize changes to historical posts, theme, language/compiler repositories or deployment.

Project completion requires the audit’s accepted findings and dispositions, accepted evergreen repairs, a separately planned and accepted Playground increment if authorized for execution, and composition of the delivered teaching path. Operator project acceptance remains a final gate. Until then, do not describe the project as closed merely because an arc ends.

## Stable inputs

- Site source `main` at `a0863e48965a83591d2d9f6e003e04c24236844d` is the audit/repair baseline.
- Lykn guidance and compiler source `release/0.6.x` at `904b13a5a8564793f2c248461407a534db5e0a64`.
- Audit planning publication: `e937e6b`, pushed and exact remote verified by root.
- Canonical planning worktree: `/Users/oubiwann/lab/lykn/site/.worktrees/planning`.

## Arc roadmap

| Arc | Capability and destination | Dependency/status |
| --- | --- | --- |
| [Arc 01 — Inventory and verify site code](arc01-audit/arc-plan.md) | Reproducible site-code audit in planning | Existing audit verified/published; retain its original records |
| [Arc 02 — Repair evergreen examples](arc02-evergreen-examples/arc-plan.md) | Executable and accurate Home, Tour, Reference and Quick Start in four source pages | Closed at local source commit `e07ac5e`; see Arc 02 closure |
| Arc 03 — Playground (not yet detailed) | Following topic requested by Operator; concrete capability, scope and checks to be established after Arc 02 | Depends on evergreen close; do not infer browser/compiler changes from this placeholder |

## Workflow and authority

Operator-selected Autonomous Mode with Sol 6.1/high coordination and Luna 6/high implementation and separate independent review. Root retains integrated-result and Git mutation ownership. Arc 02 records exact worktrees, path allowlist, contributor responsibilities and verification convention. Autonomous execution endpoint currently recorded for Arc 02; the following Playground topic needs its own approved concrete plan and assignment before source edits. No inference of project-wide execution authority.

Audit push is authorized and completed. Source push, merge, publication and deployment are separate actions and remain outside the current arc. Local source/planning commits occur under the task’s explicit file ownership; independent implementation acceptance and project Operator acceptance remain distinct gates.

## Known follow-ups

Arc 02 explicitly preserves LYKN-08 grouped exports/interop modernization, SITE-01 footer URL, LYKN-10 language-guide discrepancies and historical current-version notes outside its narrow source scope. The Playground/browser compiler is a following topic. Each follow-up must receive a recorded disposition and re-entry condition in the owning arc or later plan; unchanged guide claims must not be mistaken for verified compiler guarantees.

## Version history

- Initial audit plan: establish canonical planning and assess presented code against pinned 0.6.x guidance while preserving historical context.
- 2026-12-14 v1.1: Operator’s audit-to-repair request opens Arc 02 for broken evergreen examples, records explicit model selections and local-only publication boundary, and retains Playground as the next topic for concrete planning after Arc 02. Original audit evidence is unchanged.
