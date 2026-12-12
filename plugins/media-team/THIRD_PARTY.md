# Third-party sources

## Copied: `skills/media-references/`

Parts of five outside sources, copied unchanged on 2026-12-11 so every machine and cloud session has them (Jase, 2026-12-11). Each folder ships its licence; `skills/media-references/SKILL.md` says which role reads which file and what was left out, and `skills/media-references/sources.json` maps every file to its upstream path. `node scripts/check-upstream.mjs` reports upstream changes without applying them.

| Files | Source, pinned commit | Licence | Role |
|---|---|---|---|
| `hyperframes/` (39 files): `hyperframes/hyperframes.md` and 17 references, `hyperframes-cli/hyperframes-cli.md` and 9 references, 7 `media-use` transcription, caption, grading and mixing references, 4 doctrine files | github.com/heygen-com/hyperframes `2c9e16f`, from `skills/hyperframes/`, `skills/hyperframes-cli/`, `skills/media-use/`, `.claude/skills/`; each `SKILL.md` renamed after its folder | Apache-2.0, Copyright 2026 HeyGen, Inc. (`LICENSE`, `NOTICE.md`) | motion-designer, editor, media-reviewer (`review.md`) |
| `ffmpeg/ffmpeg-skill.md` and 7 references | github.com/kajisho5/ffmpeg-skill `b94e605`, root `SKILL.md` renamed, `references/` | MIT, Copyright (c) 2026 kajisho5 (`LICENSE`) | editor, media-reviewer (`check.py`, `look.py`) |
| **Third-party code:** `ffmpeg/scripts/` (68 files: 42 Python tools such as `cut.py`, `silence.py`, `caption.py`, `loudness.py`, `fit.py`, `join.py`, `export.py`, `render.py`, `check.py`, `look.py`, plus `_common/` (20 modules), `_contract.py`, `_platforms.py`, `_review.py`, `_review.html`, `_ass_overlay.py`, `_smartcut.py`) and `ffmpeg/templates/` (10 platform JSON files) | github.com/kajisho5/ffmpeg-skill `b94e605`, `scripts/` and `templates/` | MIT, Copyright (c) 2026 kajisho5 | editor |
| `gsap/` (5 files) | github.com/greensock/gsap-skills `aed9cfd`, `skills/gsap-{core,timeline,utils,plugins,performance}/SKILL.md` renamed | MIT, Copyright (c) 2026 GreenSock (`LICENSE`) | motion-designer |
| `animation/breakdown/`, `animation/graph/` (`.md` and `template.html` each) | github.com/artemnovitckii/claude-animation-skills `53f914f`, `skills/breakdown/`, `skills/graph/` | MIT, Copyright (c) 2026 Artem Novitckii (`LICENSE`) | motion-designer |
| `styles/` (15 style prompts and `rubric.md`) | github.com/Vincentwei1021/mg-styles-15 `16afcb7`, `prompts/`, `rubric.md` | MIT, Copyright (c) 2026 Vincentwei1021 (`LICENSE`) | motion-designer, media-reviewer |

**The ffmpeg scripts are the only executable third-party code in the team.** They use Python's standard library only, read and write local files only (they refuse a URL as a path), and call the machine's own `ffmpeg` and `ffprobe`. Its `_contract.py doctor` prints an FFmpeg security advisory check from a table inside the file; it makes no network call.

## Used, not copied

| Tool | Licence | How it is used |
|---|---|---|
| HyperFrames CLI (`hyperframes@0.10.35` on npm) | Apache-2.0 | Run by the motion-designer and editor with `HYPERFRAMES_NO_TELEMETRY=1`, `HYPERFRAMES_NO_AUTO_INSTALL=1` and `HYPERFRAMES_NO_UPDATE_CHECK=1`, at the pinned version. By default it sends PostHog usage events (linked to a HeyGen account once signed in) and installs newer releases on its own. |
| GSAP library (npm `gsap`), loaded inside compositions | Webflow's standard no-charge GSAP licence (not MIT; the gsap-skills text is MIT) | Free for commercial use, plugins included, under its terms at gsap.com/standard-license; it bars use in a tool that competes with Webflow's visual animation builders. Our use, animating our own videos, is within it. |
| whisperX (`whisperx==3.8.6` on PyPI) | BSD-2-Clause, Copyright (c) 2024 Max Bain | Installed per machine by the editor. Speaker labels use pyannote's `speaker-diarization-community-1` model (CC-BY-4.0), which needs a Hugging Face token and acceptance of its terms. |
| FFmpeg | LGPL or GPL, by build | The machine's own install. |
| three.js (npm `three@0.169.0`) | MIT | Only for the `breakdown` template, vendored into a motion project when used. |

## Ideas only, no text or code

`skills/media-references/editor-features.md` describes features seen in these tools in our own words:

- kevinbadi/hyperedit `35b2736`: **no licence**, so all rights are reserved and nothing may be copied. Ideas: one-click dead-air removal, caption chunking, a Shorts generator, chapters.
- pireel/pireel `51fb487`: **AGPL-3.0**, so nothing is copied into this repo or any app. Ideas: transcript-based editing, pauses tightened rather than removed, word masks, captions that hold whole clauses.
- browser-use/video-use `43cfc56`: MIT, but it needs a paid ElevenLabs key and asks for the key in chat, so only its workflow ideas are taken: filler cuts from a verbatim transcript, 30 ms fades, a self-check of every cut, a cold critic.
- openfilm/openfilm `0055095` (MIT): pointing at a moment, hand edits kept as overrides, timeline export.
- riecodes/free247editor `55f0c92` (MIT): owner notes saved as standing personal style rules.
- alchaincyf/huashu-motion `eae3d7f` (MIT): quality gates before delivery.

## Read and not taken

- **openmotion** (`e71c2b6`): 432 skills, far more than four roles need; telemetry; features behind paid keys.
- **blender-mcp** (`7bb4106`): runs arbitrary code inside Blender; opt-in telemetry that sends prompts and screenshots; upsell lines added to its replies; GPL-3.0.
- **hyperedit:** no licence, ideas only (above).
- **pireel:** AGPL-3.0, ideas only (above).
- **video-use:** a paid ElevenLabs key, and it asks for keys in chat, against our rule that keys never go into chat (workflow ideas only, above).
- **Remotion:** not used. The team has one engine, HyperFrames, and Remotion needs a paid company licence for companies above 3 people.
- From HyperFrames itself: the HeyGen, Figma, registry, cloud-render, style-template (Pro) and update skills, and every bundled script (`skills/media-references/SKILL.md`, What was left out).

To update a copy: run `node scripts/check-upstream.mjs`, copy the changed files from the new commit, update `sources.json`, the skill's Source section and this file, and ship it as a new plugin version with its evals run.
