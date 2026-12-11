---
name: media-references
description: The outside references the media team's roles read, copied into the team so every machine and cloud session has them: HyperFrames' composition, CLI, caption and motion references, ffmpeg-skill's tested editing scripts, GSAP's animation skills, two device-explainer templates (exploded view, line graph), fifteen motion-graphic style prompts, our own editor-features list, and how to install whisperX. Each role reads only its own parts. Use as the scriptwriter, motion-designer, editor or media-reviewer; the project's brand file always wins over anything here.
---

# Media references

Unchanged copies of the parts the roles use from five outside sources (Jase, 2026-12-11), plus `editor-features.md`, which this team wrote. Read a file only when your role's line below names it. **The project's brand file wins** over any style or taste here; where they differ, follow the brand file and note the conflict in one line.

Paths below are relative to this file's folder. A non-Claude agent (Gemini in Antigravity, Codex) reads the same files: "Skill" and "subagent" steps are Claude-only, so do their intent with your own tools.

## Set these before any HyperFrames command

**Every role, every machine, every run:**

```bash
export HYPERFRAMES_NO_TELEMETRY=1      # the CLI sends PostHog usage events by default
export HYPERFRAMES_NO_AUTO_INSTALL=1   # it otherwise installs newer releases on its own
export HYPERFRAMES_NO_UPDATE_CHECK=1   # no update notices mid-run
npx --yes hyperframes@0.10.35 <command>
```

- **Run the pinned version, 0.10.35** (`packages/cli/package.json` at the copied commit). Never bare `npx hyperframes`, `@latest` or a `--cli-version latest`; a newer version is a team change, made by updating this file and the copies (see Updates).
- The copied files say to run commands through `node <SKILLS>/hyperframes/scripts/plugin-cli.mjs`. That launcher is not copied: wherever a file says `npx hyperframes <command>`, run `npx --yes hyperframes@0.10.35 <command>` with the three variables set.
- **Skip every step that phones home or sells.** Do not send the "usage note" or run `events`, `feedback`, `usage`, `auth`, `billing`, `share`, `publish`, `cloud`, `lambda` or `cloudrun`. Do not offer the HyperFrames desktop app, Framey or `catch-up`. Do not run `skills update` or `npx skills add`. `preview --background` is fine on your own machine; its link is local.
- HyperFrames needs Node 22.19+, FFmpeg and FFprobe, and a headless Chrome (`npx --yes hyperframes@0.10.35 doctor --json`, then `browser ensure` if Chrome is missing).

## Who reads what

| File | Who reads it, for what |
|---|---|
| `hyperframes/hyperframes/hyperframes.md` | motion-designer: the render contract (12 rules) and work loop, read first for every composition. editor: the contract, before assembling motion shots with footage. Ignore its usage-note, desktop-app and `usage --json` lines (above). |
| `hyperframes/hyperframes/references/format.md`, `motion.md`, `runtimes.md` | motion-designer: scenes, attributes, fonts, eases, cuts and GSAP inside a composition. |
| `hyperframes/hyperframes/references/types/explainer.md`, `types/data.md`, `types/vertical.md`, `types/launch.md` | motion-designer: the shape of an explainer, a chart, a 9:16 clip, and (for ads) a launch film. |
| `hyperframes/hyperframes/references/story.md`, `spec.md`, `storyboard.md`, `storyboard-format.md`, `look.md`, `film.md` | motion-designer: from the script's shot list to a numbered spec before building. scriptwriter: `film.md` § Script and pacing for words per second. |
| `hyperframes/hyperframes/references/captions.md`, `overlays.md`, `sound.md` | editor and motion-designer: captions and cards over a talking head, and sound on visible actions. |
| `hyperframes/hyperframes/references/review.md` | motion-designer: the self-review before hand-off. media-reviewer: its checks, reported in our finding shape. |
| `hyperframes/hyperframes-cli/hyperframes-cli.md` and `hyperframes/hyperframes-cli/references/` | motion-designer and editor: `init`, `lint`, `check`, `snapshot`, `timeline` edits, `transcribe`, `render`, `doctor`. Cloud, Lambda and Cloud Run references are not copied. |
| `hyperframes/media-use/audio/references/transcribe.md`, `captions/*.md` | editor: transcription models (always pass `--model`) and caption authoring, motion and transcript checks. |
| `hyperframes/media-use/references/local.md`, `grading.md`, `mixing.md` | editor: local grade, loudness, beats, fades and ducking on placed audio. Skip any line that needs a HeyGen sign-in. |
| `hyperframes/doctrine/motion-doctrine.md`, `cut-the-curve.md`, `seam-craft.md` | motion-designer: motion continuity between scenes, seam techniques, and white-flash guards. They name `seam-gate` scripts that are not copied: check seams by eye on `snapshot` frames instead. |
| `hyperframes/doctrine/captions-overlay.md` | editor and motion-designer: captions are an overlay, never a reserved band. |
| `gsap/gsap-core.md`, `gsap-timeline.md`, `gsap-utils.md`, `gsap-plugins.md`, `gsap-performance.md` | motion-designer: GSAP tweens, timelines, SplitText, DrawSVG and MorphSVG. In HyperFrames every timeline is paused and registered (contract rule 3); never ScrollTrigger. |
| `animation/breakdown/` | motion-designer: an exploded view of a device with numbered, labelled parts (the PCB, battery, enclosure of a Geniotek product). |
| `animation/graph/` | motion-designer: a line graph that draws itself while a number counts up. Real numbers only. |
| `styles/01-flat-vector.md` to `styles/22-hud.md` (15 files) | motion-designer: pick one style per video unless the brand file sets one; read its English prompt block (the Chinese "how to use" notes around it can be skipped). Their links to `demos/` point to upstream and are not copied. |
| `styles/rubric.md` | media-reviewer and motion-designer: a harsh scoring rubric for a finished motion shot (its English prompt block). |
| `ffmpeg/ffmpeg-skill.md` | editor: the request-to-script table, workflow order and report format for every cut, join, caption, loudness and export step. |
| `ffmpeg/references/` | editor: `workflow.md`, `requests.md`, `gotchas.md`, `devices.md` (screen recordings, phones), `flags.md`, `timestamps.md`, `report.md`, when the table sends you there. |
| `ffmpeg/scripts/`, `ffmpeg/templates/` | editor: run as `python3 ffmpeg/scripts/<name>.py`. Third-party code (MIT), standard library only, local files only. |
| `editor-features.md` | editor: the features our editing should have and how each is done here. Also the brief for a future OS Flow editor app. |

## The ffmpeg scripts

`ffmpeg/ffmpeg-skill.md` writes `<skill-dir>`: here that is the `ffmpeg/` folder beside this file. They need FFmpeg 6.1+ and Python 3.10+, and refuse what they cannot do with a message saying what to change. `python3 ffmpeg/scripts/_contract.py doctor` reports what is missing; run it only after a `missing_tool` error. Its `--transcribe` flags look for whisper.cpp, faster-whisper or openai-whisper; with whisperX, pass the transcript as `--words <file>.json` instead (whisperX's JSON has the `segments[].words[]` shape the scripts read).

## whisperX (installed, not copied)

whisperX (github.com/m-bain/whisperX, BSD-2-Clause) gives word-level timestamps the cut and caption steps need. Install it once per machine in its own environment, pinned:

```bash
python3 -m venv ~/.venvs/whisperx && ~/.venvs/whisperx/bin/pip install "whisperx==3.8.6"
~/.venvs/whisperx/bin/whisperx talk.wav --model large-v3 --language en --compute_type int8 --device cpu \
  --output_format json --output_dir transcripts/
```

- Always name `--language`; omit `--device cpu --compute_type int8` on a machine with an NVIDIA GPU. The first run downloads the model.
- **Speaker labels (`--diarize`) need a Hugging Face read token and acceptance of pyannote's terms** for `pyannote/speaker-diarization-community-1` (CC-BY-4.0) on the account that owns the token. The token lives in the machine's `HF_TOKEN` environment variable or the cloud environment's secrets, which whisperX reads when `--hf_token` is left out. Never paste it into chat, a file or a command line.
- No Python, or a one-off clip: `npx --yes hyperframes@0.10.35 transcribe <file> --model small.en` works too (`hyperframes/media-use/audio/references/transcribe.md`).

## What was left out

- **HyperFrames:** `figma`, `hyperframes-registry` (its block catalogue and `add`, which pulls code from HeyGen's registry into a project), `media-use`'s own `SKILL.md` and its HeyGen, TTS, avatar, music-catalog and setup references (sign-in and credit upsell), `style-sampling` (a paid Pro feature), `reverse-any-video`, `slideshow`, `remotion-to-hyperframes`, the repo-only `changelog-video` and `oversized-cursor`, the seven registry block skills, and every `scripts/` folder (the launcher, telemetry and HeyGen clients). From the CLI references: `cloud.md`, `cloudrun.md`, `lambda.md` and `feedback.md`. From `hyperframes/hyperframes/references/`: `plugin-installation.md` and `skill-lifecycle.md` (the launcher and skill updates, replaced by the pinned command above), `path-tracing.md` and the 3D, character and music type files (not our videos yet).
- **ffmpeg-skill:** its `references/scripts.md` (230 KB of flags; `--help` lists them), the architecture, CI and process pitfall notes for its developers, `bin/`, the MCP server, tests, demos and assets.
- **gsap-skills:** `gsap-react`, `gsap-frameworks`, `gsap-scrolltrigger` (no scrolling in a rendered video) and `llms.txt`.
- **claude-animation-skills:** every skill but `breakdown` and `graph`, and each skill's `build.py` and the shared `kit/` (its setup installs Playwright and runs HyperFrames 0.8.34, below the CLI's own floor). Fill a template by hand instead: copy `template.html` into a HyperFrames project as `index.html`, replace `__SPEC__` with the spec's JSON and `__DURATION__` with the length in seconds, put `gsap.min.js` (npm `gsap`) in `vendor/` and, for `breakdown`, `three.module.js` and `RoomEnvironment.js` (npm `three@0.169.0`) in `vendor/three/`, add the fonts the template names, then `check` and `render` with the pinned CLI.
- **mg-styles-15:** the rendered films, demos source, audio library, harness, site and fonts (about 590 MB); only the 15 prompts and the rubric.

## Updates

Run `node scripts/check-upstream.mjs` from the repo root. It compares every copied file with its upstream's default branch and prints what changed and the new commit; it never writes. To take an update: copy the files again from the new commit, update `sources.json`, this file's Source section, `THIRD_PARTY.md` and the pinned HyperFrames version if it moved, and ship it as a new plugin version with its evals run.

## Source

Copied unchanged on 2026-12-11; each folder holds its source's licence. `sources.json` lists every file with its upstream path.

- `hyperframes/`: github.com/heygen-com/hyperframes at `2c9e16fa2e295215b667d5fb57f4bb8151823089`, from `skills/hyperframes/`, `skills/hyperframes-cli/`, `skills/media-use/` and `.claude/skills/` (the four doctrine files). Each `SKILL.md` is renamed after its folder so it does not load as a separate skill. Apache License 2.0, Copyright 2026 HeyGen, Inc. (`hyperframes/LICENSE`, with `hyperframes/NOTICE.md`).
- `ffmpeg/`: github.com/kajisho5/ffmpeg-skill at `b94e605d6ed5deb0d89113c92dad1248013f6793`: the root `SKILL.md` as `ffmpeg-skill.md`, seven files from `references/`, all of `scripts/` and `templates/`. MIT, Copyright (c) 2026 kajisho5 (`ffmpeg/LICENSE`).
- `gsap/`: github.com/greensock/gsap-skills at `aed9cfd3277740755f6bfc1155c7aa645403b760`, five `skills/<name>/SKILL.md` files as `<name>.md`. MIT, Copyright (c) 2026 GreenSock (`gsap/LICENSE`). The GSAP library itself is not copied; it is under Webflow's standard no-charge licence (`THIRD_PARTY.md`).
- `animation/`: github.com/artemnovitckii/claude-animation-skills at `53f914f7c694b4d4db707e34ebf9af5b3fc18814`, `skills/breakdown/` and `skills/graph/` (`SKILL.md` and `template.html`). MIT, Copyright (c) 2026 Artem Novitckii (`animation/LICENSE`).
- `styles/`: github.com/Vincentwei1021/mg-styles-15 at `16afcb761f071b735852cdbb7de1231239123766`, the 15 files in `prompts/` and `rubric.md`. MIT, Copyright (c) 2026 Vincentwei1021 (`styles/LICENSE`).
- `editor-features.md`: written by this team, ideas only, no copied text or code.
