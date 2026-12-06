---
name: design-references
description: The outside design references the design team's roles read, copied into the team so a cloud session has them: impeccable's audit checks and shape interview, ui-ux-pro-max's UX quick reference, emil-design-eng's motion principles, claudekit's design-system token and state references, and Anthropic's frontend-design. Each role reads only its own parts. Use as the designer, design-auditor or the dev team's lane owner; the app's design system always wins over anything here.
---

# Design references

These files are unchanged copies of the parts the roles use from five outside skills (Jase, 2026-12-05 and 2026-12-06). The skills on Jase's account never loaded in cloud sessions, so every design report since 2026-11-14 ran on the auditor's core checklist alone. Read a file only when your role's line below names it. **The app's design system wins** over any of them: a rule here that the design system settles otherwise is a taste conflict, not a finding.

| File | Who reads it, for what |
|---|---|
| `impeccable/audit.md` | design-auditor: the technical checks (accessibility, performance, responsive, theming, anti-patterns). Report in the auditor's own finding shape, not audit.md's scorecard. |
| `impeccable/shape.md` | designer: the discovery interview and the design brief, before drawing a screen. Its Phase 2 points to impeccable's new-work flow, which is not copied: settle visual direction from the app's design system and the design-system skill instead. |
| `ui-ux-pro-max/quick-reference.md` | design-auditor: section 1, Accessibility, and section 2, Touch & Interaction, against WCAG 2.2 AA. designer: sections 4 to 6 (style, layout, typography and color) as options to weigh against the design system. |
| `emil-design-eng/emil-design-eng.md` | design-auditor: motion and interaction only (durations, easing, reduced motion, what should not animate). Skip its opening greeting. The dev team's lane owner reads it too, while building a designed screen. |
| `design-system/` | designer, and the dev team's lane owner while building a designed screen: the three-layer tokens (`token-architecture.md`, `primitive-tokens.md`, `semantic-tokens.md`, `component-tokens.md`) and component states (`states-and-variants.md`, `component-specs.md`). Its examples are examples: the app's own tokens and names win. |
| `frontend-design/frontend-design.md` | designer: the two-pass plan for marketing pieces, and its list of generated-look defaults as a self-check on every screen. Never the app's fonts, palette or radius. |

## What was left out

The skills' scripts and search data are not copied. design-system's `SKILL.md` (slide generation and its scripts), `tailwind-integration.md`, `scripts/`, `data/` and `templates/` are left out, since the roles use only its token and state references, and the apps do not use Tailwind. Also left out: impeccable's `scripts/impeccable` detector and CLI, ui-ux-pro-max's `search.py` and its palette, font and style catalogues. Where `audit.md` says to run `scripts/impeccable` (`detect`, `audit-storage`), do that check by hand and say in the report that the detector did not run. Its `audit.native.md` is not copied, so a native app's audit uses the core checklist. ui-ux-pro-max's searchable palettes and font pairings are not here: the designer draws them from the design-system skill and the app's own design system.

## Source

Copied unchanged on 2026-12-05 and 2026-12-06; each folder holds its licence.

- `impeccable/audit.md` and `impeccable/shape.md`: github.com/pbakaus/impeccable at `6c9c26fa99a6ab37e1547fa6fb393f51ceee853b`, `plugin/skills/impeccable/reference/`. Apache License 2.0 (`impeccable/LICENSE`), with the project's `NOTICE.md` (`impeccable/NOTICE.md`).
- `ui-ux-pro-max/quick-reference.md`: github.com/nextlevelbuilder/ui-ux-pro-max-skill at `d13dcbe5d2ebc8c31b9bc140614fe3ca55e2634f`, `.claude/skills/ui-ux-pro-max/references/`. MIT License (`ui-ux-pro-max/LICENSE`).
- `design-system/` (six files): github.com/nextlevelbuilder/ui-ux-pro-max-skill at `d13dcbe5d2ebc8c31b9bc140614fe3ca55e2634f`, `.claude/skills/design-system/references/`. MIT (`design-system/LICENSE`, with `design-system/NOTICE.md`); the skill's frontmatter names claudekit as author.
- `frontend-design/frontend-design.md`: github.com/anthropics/skills at `c82f95bc9d46711013adb11f692bcd915f559ce0`, `skills/frontend-design/SKILL.md`, renamed so it is not loaded as a second skill. Apache License 2.0 (`frontend-design/LICENSE.txt`, with `frontend-design/NOTICE.md`); identical to the copy on Jase's account.
- `emil-design-eng/emil-design-eng.md`: github.com/emilkowalski/skills at `f2a50de0df80919bea4a498af1c7d2b38bce5ebf`, `skills/emil-design-eng/SKILL.md`, renamed so it is not loaded as a second skill. MIT License (`emil-design-eng/LICENSE`).
