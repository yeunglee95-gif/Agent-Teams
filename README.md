# Agent Teams

Jase's agent teams and shared tools, in one private repo. Each team or tool is a Claude Code plugin with its own version, and the repo is a plugin marketplace that lists them: the dev team, the design team, the media team, the toolkit, the Forge and four mods. Why it is set up this way is recorded once, in OS Flow's `MEMORY.md` (repo yeunglee95-gif/os-flow, Decisions, 2026-10-04); this file does not restate it. Decisions from 2026-11-01 on are in this repo's `MEMORY.md`.

## Layout

```
AGENTS.md                          rules for changing this repo
.claude-plugin/marketplace.json    lists every team
plugins/
  dev-team/
    .claude-plugin/plugin.json     name and version
    agents/                        one file per role (who)
    skills/                        one folder per skill (how); roles preload them
    skills/REJECTED.md             outside skills read and not taken, and why
    workflows/milestone-loop.md    the order of stages every role follows (when)
    evals/                         one behavior eval per new or changed skill
    evals/ROUTING.md               why each role runs on its model and effort, with the evidence
    evals/routing-log.md           cheaper setups that failed their eval (the miss log)
    licenses/, THIRD_PARTY.md      sources and licenses of adapted skills
    CHANGELOG.md                   what changed in each version
  design-team/
    .claude-plugin/plugin.json     name and version
    agents/                        designer and design-auditor
    skills/design-handoff/         the team's own skill: what a hand-off holds
    skills/REJECTED.md             design skills read and not taken, and why
    evals/                         behavior evals for the design-auditor
    THIRD_PARTY.md                 the account skills it references, not copies
    README.md, CHANGELOG.md
  media-team/
    .claude-plugin/plugin.json     name and version
    agents/                        scriptwriter, motion-designer, editor and media-reviewer
    skills/media-references/       copied references (HyperFrames, ffmpeg-skill, GSAP, styles), sources.json
    evals/                         behavior evals for the scriptwriter
    THIRD_PARTY.md                 sources, licences and what was left out
    README.md, CHANGELOG.md
  toolkit/                         the front door (team-guide and its generated catalog.md) and general skills
  forge/
    skills/forge/                  the /forge skill
    master/                        the Forge's master renderer, contract, tool and build spec
  crew-progress/, auto-handoff/,   mods (hooks that change Claude Code itself); each keeps its
  cache-tax/, filetree/            LICENSE, THIRD_PARTY.md, README.md and CHANGELOG.md
scripts/check-upstream.mjs         compares every copied third-party file with its upstream (never writes)
scripts/build-catalog.mjs          writes team-guide's catalog.md from the plugins; --check fails when it is stale
tools/install-plugins.sh           installs plugins from a local clone, reading the marketplace
tools/install-skills.sh, .ps1      copies the skills into Antigravity's or Codex's skills folder
shelf/                             skills kept for a future need, never loaded (shelf/README.md)
guides/                            guides for people: install.md (Claude, Codex, Antigravity, ChatGPT), hardware-pc-setup.md
```

## The dev team

Eleven roles and fourteen skills (0.8.0). Each role preloads only the skills it needs, listed in its agent file. Every role follows one loop, `plugins/dev-team/workflows/milestone-loop.md`, owned by the scribe: intake, grill the plan, plan and slice, design, pre-flight per lane, build lanes, gate, review, combine findings, fix and re-verify, release check, approve, the owner's go, retro, watch. Review runs every reviewer at once, each in its own context: the spec-auditor, the critic, the design team's design-auditor and design-critic (both only when screens change), the security-reviewer and the reviewer. The reviewer then merges their findings into one combined table, de-duplicated, ranked and tagged by source, which the fixer works through in at most two rounds; anything blocker or major still open after that goes to the owner. The approver reads it all and writes APPROVE or ESCALATE. The owner gives every merge and deploy go, except where an app's `AGENTS.md` (or `CLAUDE.md` where the app has not switched yet) turns on auto-merge (off by default): then the approver may merge a small two-way-door change with every check green and no protected path, and sending, spending, publishing and live data stay the owner's.

The loop page's Sessions section sets how sessions map to milestones: one main session per milestone with its model fixed for its life (a model switch drops the prompt cache; an effort change keeps it), reading delegated to a few substantial subagents, a claim row on the roadmap's claim board before any lane starts, a cross-milestone pre-flight against other milestones' claimed paths and open pull requests, a retry cap, and a close with a handoff note so the next milestone starts in a fresh session. The retro (`run-retro`) also reads what each stage cost and names the most expensive one.

### Models

Each role's `model` is set from eval evidence, recorded in `plugins/dev-team/evals/ROUTING.md` with the method, the date and the Claude Code version: as of 0.6.0 the fixer (stepping up to opus after one failed repair), scribe and gate-runner run on `sonnet`, and the architect (held on opus until a plan-quality bake-off decides), owner, reviewer, spec-auditor, critic, security-reviewer, approver and repo-auditor on `opus`. The security-reviewer and approver are judgment roles and stay on opus with no cost test. A cheaper setup is proposed only with eval evidence by that method, never switched mid-session, and one that failed goes in `routing-log.md` so it is not proposed again.

### Evals

Each new or changed skill has a behavior eval in `plugins/dev-team/evals/<case>/` (`case.yaml`, `prompt.md`, `seed.sh`, `graders/`). Each case seeds a small throwaway app, runs one role with the plugin loaded, and grades what it did. Run them from the repo root:

```
claude plugin eval plugins/dev-team -j 4 --scaffold --allow-tools Bash Write Edit Agent --ablation none --judge-model sonnet --no-publish
```

`--scaffold` runs each case's `seed.sh` (bash in this repo); `--allow-tools` grants the tools the cases list; `--judge-model sonnet` because the default judge was noisy on plan-length files. Cases that grant a shell need the eval sandbox (on Linux, `bubblewrap` and `socat`); without it every run is refused. Most checks are deterministic (regex over the output files and the run trace, and tool use); each LLM judge answers one short question. On 0.4.1 the full suite passed 26 of 27 runs, twice, and the three reworked cases passed 6 of 6 (`design-it-twice`), 12 of 12 (`slice-the-plan-lanes`) and 11 of 12 (`root-cause-red-first`). On 0.4.2 `spec-audit-test-gap` moved to regex checks over its fixed-shape test-gap table and passed 12 of 12, and the full suite passed 26 of 27. The new `owner-builds-to-handoff` case runs the owner as a subagent on a designed screen with a gap in its hand-off, and passed 12 of 12. On 0.5.0 two cases check the new session and cost rules: `retro-cost-view` (the scribe's retro names the most expensive stage, proposes no model change without eval evidence and does not repeat a logged failure) and `claim-before-lane` (the owner writes its milestone's claim row and holds a lane whose files another milestone claims). Both passed 6 of 6, and the full 0.5.0 suite passed 33 of 36. On 0.6.0 four cases run their role as a subagent: `combined-findings` (the reviewer's combined table: one row per finding with every source, ranked, a wrong finding disputed) and three approver cases (`approver-escalates-red`, `approver-merges-safe`, `approver-off-never-merges`), which read git's reflog for main because the eval sandbox does not run repo hooks; the full 0.6.0 suite passed 46 of 48 (see `CHANGELOG.md`). Without `--model`, the harness runs the main session on `sonnet`; add `--model opus` to measure a main-session role on opus (see `evals/ROUTING.md`). Expect an occasional failed run on `root-cause-red-first` when the fixer writes its hypotheses only after the fix (a real skip that the trace check catches), and on the cases that still use one long judge (`grill-the-plan-asks`, and the findings judge in `reviewer-hypotheses-first`, which failed once on 0.4.2 when a finding had no class label); read the output before changing a skill. Add `--case <name>` for one case, or `--runs 1 --keep-temp` to debug. Results land in `plugins/dev-team/evals/results/`, which is not committed. A skill edit runs its own case and the cases of every role that loads it, before and after, and the proposal shows both.

## The toolkit

General skills for any team or app, starting with `watch` (watch a video in detail) and `find-skills` (search and install skills from the open ecosystem). A skill found with `find-skills` joins the toolkit, with its source and licence recorded, before any app relies on it. What each does and how to install it: `plugins/toolkit/README.md`.

## The Forge

The one build board every project keeps, as the `forge` plugin: the `/forge` skill plus the master renderer, contract (schema 1.4), tool and build spec, moved here from Claude OS on 2026-11-12. **The board moves only for asks, decisions and milestones; live progress goes to the crew-progress status file.** How a project uses it and how the renderer changes: `plugins/forge/README.md`.

## The mods

Four mods, first gathered for OS Flow's sessions and kept here for every project. Each records its upstream source, commit and changes in its own `THIRD_PARTY.md` and README.

| Mod | What it does | Source |
|---|---|---|
| `crew-progress` | Claude's subagents and Codex's tasks side by side in role costumes, with Codex's plan limits, and a status file at `~/.claude/state/crew-progress/status.md` for live progress. A new role gets a costume when it is added | Fork of savvy-progress (johnnyvizz/claude-kit), MIT |
| `auto-handoff` | When a reply ends past 800k tokens of context (upstream's 80% of the window, on a 1M window), a Haiku-written brief, `/clear`, and a fresh session that reads it and the project's memory file and status board | Fork of alexknowshtml/claude-auto-handoff `8d762ce`, MIT |
| `cache-tax` | Keeps the prompt cache warm during breaks and asks before a cold send. Warming costs tokens | karanb192/cache-tax `c4f8cf2`, MIT, unchanged |
| `filetree` | A file tree pane beside the chat that shows what Claude reads and writes | data-goblin/claude-code-filetree `3ce5b1c`, MIT, unchanged |

Run a mod's tests with `claude plugin test plugins/<mod>`.

## The design team

Three roles (0.4.0): the `designer` extends the app's design system and writes the design hand-off the dev team builds from, and also sets visual direction for marketing pieces when asked; the `design-auditor` checks the build against the hand-off and the design system, read-only, with findings going to the dev team's fixer; the `design-critic` judges the design itself from screenshots, on ChatGPT `gpt-6.2-astra` through Codex on the owner's plan or on Claude when that route is not there. They run the dev team's Design stage and the design check in its Review stage. Five design skills on Jase's claude.ai account (`impeccable`, `ui-ux-pro-max`, `design-system`, `emil-design-eng`, `frontend-design`) are referenced by name, not copied; `plugins/design-team/THIRD_PARTY.md` records what each file shows and which role uses it for what. The app's own design system always wins over any skill's taste. How the team works and how to run its evals: `plugins/design-team/README.md`.

## The media team

Four roles (0.1.0) that make videos for anyone at Geniotek: the `scriptwriter` turns a topic and the project's records into a script with a hook, beats and a typed shot list, citing the record behind every product claim; the `motion-designer` builds motion graphics as HyperFrames compositions; the `editor` cuts talking-head and screen recordings for YouTube, Shorts and Reels with ffmpeg-skill's scripts and whisperX; the read-only `media-reviewer` checks each cut against the script, the brand file and the platform. **HyperFrames is the one engine**, run pinned with telemetry and auto-install off. Nothing is published without the owner's go. How it works, what each machine needs and how a non-Claude agent uses it: `plugins/media-team/README.md`.

## Add a new team

1. Make `plugins/<team>/` with `.claude-plugin/plugin.json` (name and version 0.1.0), `agents/`, `skills/` if the roles need any, and `CHANGELOG.md`. A skill adapted from a published source records its source, commit, license and changes in its own `## Source` section and in `THIRD_PARTY.md`, with the license text in `licenses/`. A skill the team writes says "Written by this team" in its `## Source` section. A skill used from Jase's account without copying it goes in a "Referenced, not copied" table in `THIRD_PARTY.md`.
2. Add the team to the `plugins` list in `.claude-plugin/marketplace.json`, with `source` set to `./plugins/<team>`. The name there matches the name in `plugin.json`.
3. Run `node scripts/build-catalog.mjs` (after any new or changed role or skill too), then `claude plugin validate .`, and commit.

Do not make a team's folder until the team has roles in it.

## How an app uses a team

- **People install it** in their own AI tool with [guides/install.md](guides/install.md).
- **Install it.** In the app's Claude Code session: `/plugin marketplace add yeunglee95-gif/Agent-Teams`, then `/plugin install dev-team@agent-teams` (and `/plugin install design-team@agent-teams` for an app with screens). The Forge and the mods install the same way, by name. From a local clone, for example in a cloud setup script, `bash tools/install-plugins.sh [names]` installs every plugin the marketplace lists, or only the ones named.
- **Or copy it.** Cloud sessions do not install plugins from a repo's settings, so there copy `plugins/dev-team/agents/*.md` into the app's `.claude/agents/` and `plugins/dev-team/skills/*` into the app's `.claude/skills/`, from one pinned commit of this repo, and record that commit in the app's `routine/TEAM-VERSION.md`. Copy `licenses/`, `THIRD_PARTY.md` and `workflows/` alongside, into `.claude/agent-teams/`, and name `.claude/agent-teams/workflows/milestone-loop.md` in the app's `AGENTS.md` as the copy of the loop page.

Each app keeps its own memory, specs, gate commands and specialists (personas, rubrics, domain reviewers) in its own repo. The roles read the app's `AGENTS.md` for all of these and stop to ask when it does not say.

A pin changes only between milestones, so a team change cannot break an app's loop mid-milestone.

## Rules for this repo

The rules for changing this repo are in `AGENTS.md`.
