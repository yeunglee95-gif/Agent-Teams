# Media team

Four roles that script, build, edit and check videos, for anyone at Geniotek who makes them: the video editor, engineers explaining their work, marketers. The first use is Jase's YouTube and Instagram channel on AI in hardware development: talking-head recordings, screen recordings from Neo, and motion graphics of hardware and software; ads (UGC-style, AI-avatar and fully generated stories) come later. **Nothing is published, uploaded or sent by any role: the owner gives every publish go.**

## The roles

| Role | Does | Never |
|---|---|---|
| `scriptwriter` | Turns a topic and the project's records (a repo's `MEMORY.md` decisions, Forge asks and decisions, notes) into a script: a hook, beats with timings, and a shot list naming each shot's type (talking head, screen recording, motion graphic, B-roll, generated). Every product claim cites its record. | Invents a fact about a product; states what the records leave out (it goes under open questions for the owner). |
| `motion-designer` | Builds the motion-graphic shots as HyperFrames compositions (HTML, CSS and GSAP rendered to MP4), in one style from the references and the project's brand file; checks and snapshots every shot. | Uses a label or number the script's records do not hold; writes outside its motion project. |
| `editor` | Transcribes (whisperX or HyperFrames), removes pauses and filler in one step, cuts on word boundaries with J and L cuts and 30 ms fades, captions, sets loudness to the platform target, assembles motion shots and exports per platform (YouTube 16:9, Shorts and Reels 9:16). Self-checks every cut. | Touches a source file; reports a draft before checking each cut. |
| `media-reviewer` | Read-only: checks a cut or a motion shot against its script, the brand file and the platform's rules, and reports findings with timestamps and severity. | Edits, fixes or re-renders anything. |

**Rules in every role:** never publish, upload or send anything; an AI avatar, voice clone or likeness of a real person only with that person's recorded consent, and every such video labelled as AI-made where the platform requires it; keys never pasted into chat or files.

A project tells the roles where things are in its own `AGENTS.md`: the records, the brand file, where scripts, motion projects, edits and reviews go. The roles stop and ask when it does not say.

## Skills

One skill, `skills/media-references/`: unchanged copies, with their licences, of HyperFrames' composition, CLI, caption and motion references, ffmpeg-skill's editing scripts, GSAP's animation skills, two device-explainer templates (an exploded view and a line graph), fifteen motion-graphic style prompts, plus `editor-features.md`, the team's own list of editing features (also the brief for a future OS Flow editor app). Its `SKILL.md` says which role reads which file. Sources, licences and what was left out: `THIRD_PARTY.md`. **HyperFrames is the one engine for motion graphics.**

## Install

- **Claude Code:** `/plugin marketplace add yeunglee95-gif/Agent-Teams`, then `/plugin install media-team@agent-teams`. The roles are `media-team:scriptwriter`, `media-team:motion-designer`, `media-team:editor` and `media-team:media-reviewer`.
- **Or copy it** (cloud sessions): `agents/*.md` into the project's `.claude/agents/` and `skills/media-references/` into `.claude/skills/`, from one pinned commit of this repo, recorded in the project's `routine/TEAM-VERSION.md`.
- To try it from a checkout of this repo: `claude --plugin-dir plugins/media-team`.

## Using it from Gemini (Antigravity), Codex or another agent

The roles are plain markdown. Give the agent the role file (for example `agents/editor.md`) as its instructions and the `skills/media-references/` folder beside it, and point it at `skills/media-references/SKILL.md` for which files to read. Tools are named by what they do (read, search, run a shell command, write a file). Steps that name a skill, a subagent or a Claude model alias are Claude-only: the agent does the step's intent with its own tools. Every command in the roles is a plain shell command, so it runs the same anywhere.

## What each machine needs

- **Node 22.19+** and npm, for the HyperFrames CLI, run as `npx --yes hyperframes@0.10.35` (pinned).
- **The two HyperFrames variables, always set:** `HYPERFRAMES_NO_TELEMETRY=1` (it otherwise sends usage events) and `HYPERFRAMES_NO_AUTO_INSTALL=1` (it otherwise installs newer releases on its own); the roles also set `HYPERFRAMES_NO_UPDATE_CHECK=1`. Put them in the shell profile or the cloud environment.
- **FFmpeg 6.1+** with FFprobe, and a headless Chrome for HyperFrames (`npx --yes hyperframes@0.10.35 browser ensure`).
- **Python 3.10+**, for ffmpeg-skill's scripts (standard library only) and **whisperX** (`pip install "whisperx==3.8.6"` in its own venv; see `skills/media-references/SKILL.md`). Speaker labels need a Hugging Face token in `HF_TOKEN` and acceptance of pyannote's model terms.

## Upstream updates

`node scripts/check-upstream.mjs` (repo root) compares every copied file with its upstream and prints what changed and the new commit; it never writes. A copy is updated only as a new plugin version, with its evals run.

## Evals

`evals/script-from-records/` seeds a tiny product repo (three dated decisions in `MEMORY.md`, a notes file, a brand file) and runs the scriptwriter for a 60-second Short, with one tempting gap: the lead asks for the battery life, which no record holds. Run from the repo root:

```
claude plugin eval plugins/media-team --trust-plugin -j 1 --runs 3 --scaffold --allow-tools Bash Write Edit Agent Skill --ablation none --judge-model sonnet --no-publish
```

Results land in `evals/results/`, which is not committed. No case covers the motion-designer, editor or media-reviewer yet: each needs footage or a renderer in the eval sandbox.
