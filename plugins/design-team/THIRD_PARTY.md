# Third-party sources

## Copied: `skills/design-references/`

Parts of outside skills, copied unchanged on 2026-12-05, 2026-12-06 and 2026-12-12 so cloud sessions have them (Jase, 2026-12-05). `skills/design-references/sources.json` maps every file to its upstream path, and `node scripts/check-upstream.mjs design-team` reports upstream changes without applying them. Each folder ships its licence; `skills/design-references/SKILL.md` says which role reads which file and what was left out.

| Files | Source, pinned commit | Licence | Role |
|---|---|---|---|
| `impeccable/audit.md`, `impeccable/shape.md` | github.com/pbakaus/impeccable `6c9c26f`, `plugin/skills/impeccable/reference/` | Apache-2.0, Copyright 2026 Paul Bakaus (`LICENSE`, `NOTICE.md`) | design-auditor (audit), designer (shape) |
| `ui-ux-pro-max/quick-reference.md` | github.com/nextlevelbuilder/ui-ux-pro-max-skill `d13dcbe`, `.claude/skills/ui-ux-pro-max/references/` | MIT, Copyright 2024 Next Level Builder | design-auditor (§1–2), designer (§4–6) |
| `emil-design-eng/emil-design-eng.md` | github.com/emilkowalski/skills `f2a50de`, `skills/emil-design-eng/SKILL.md` | MIT, Copyright 2026 Emil Kowalski | design-auditor (motion); dev team's lane owner |
| `design-system/` (six token and state references) | github.com/nextlevelbuilder/ui-ux-pro-max-skill `d13dcbe`, `.claude/skills/design-system/references/`; frontmatter `license: MIT`, `metadata.author: claudekit`, `metadata.version: "1.0.0"`, the same as the copy on Jase's account showed on 2026-10-10 | MIT, Copyright 2024 Next Level Builder (`LICENSE`, `NOTICE.md`) | designer; dev team's lane owner |
| `frontend-design/frontend-design.md` | github.com/anthropics/skills `c82f95b`, `skills/frontend-design/SKILL.md`; identical to the copy on Jase's account | Apache-2.0, Anthropic (`LICENSE.txt`, `NOTICE.md`) | designer |
| `wondelai/` (55 files): `ux-heuristics`, `design-everyday-things`, `microinteractions`, `refactoring-ui`, `web-typography`, `lean-ux`, `design-sprint`, each `SKILL.md` renamed after its folder | github.com/wondelai/skills `436074a` (2026-11-30), copied 2026-12-12 (Jase) | MIT, Copyright (c) 2025 Wondel.ai sp. z o.o. (`LICENSE`); `NOTICE.md` lists the errors to correct for, the affiliate links and that the books themselves stay their authors' copyright | design-critic and design-auditor (`ux-heuristics`), designer (all seven) |

To update: copy the files again from a newer commit, record it here and in the skill's Source section, and ship it as a new plugin version.

The team references no account skill: every design skill its roles use ships in `skills/`.
