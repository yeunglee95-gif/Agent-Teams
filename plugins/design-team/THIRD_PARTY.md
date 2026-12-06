# Third-party sources

## Copied: `skills/design-references/`

Parts of three outside skills, copied unchanged on 2026-12-05 so cloud sessions have them (Jase, 2026-12-05). Each folder ships its licence; `skills/design-references/SKILL.md` says which role reads which file and what was left out.

| Files | Source, pinned commit | Licence | Role |
|---|---|---|---|
| `impeccable/audit.md`, `impeccable/shape.md` | github.com/pbakaus/impeccable `6c9c26f`, `plugin/skills/impeccable/reference/` | Apache-2.0, Copyright 2026 Paul Bakaus (`LICENSE`, `NOTICE.md`) | design-auditor (audit), designer (shape) |
| `ui-ux-pro-max/quick-reference.md` | github.com/nextlevelbuilder/ui-ux-pro-max-skill `d13dcbe`, `.claude/skills/ui-ux-pro-max/references/` | MIT, Copyright 2024 Next Level Builder | design-auditor (§1–2), designer (§4–6) |
| `emil-design-eng/emil-design-eng.md` | github.com/emilkowalski/skills `f2a50de`, `skills/emil-design-eng/SKILL.md` | MIT, Copyright 2026 Emil Kowalski | design-auditor (motion) |

To update: copy the files again from a newer commit, record it here and in the skill's Source section, and ship it as a new plugin version.

## Referenced, not copied

Synced to Jase's claude.ai account and preloaded by plain name in the designer's `skills:` list. They do not load in cloud sessions, where the designer works from `design-handoff`, `design-references` and the app's design system.

| Skill | Version and licence as found | What for |
|---|---|---|
| design-system | `license: MIT`; `metadata.author: claudekit`; `metadata.version: "1.0.0"` | three-layer tokens (primitive, semantic, component), day and night, component state tables |
| frontend-design | Apache License 2.0 (`LICENSE.txt`); no version (read 2026-10-18) | the two-pass plan for marketing pieces; its list of generated-look defaults as a self-check on every screen; never the app's fonts, palette or radius |
