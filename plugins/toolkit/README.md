# Toolkit

Skills for any team or app, kept here so a new environment or AI tool gets them by installing one plugin.

| Skill | Use it to |
|---|---|
| `watch` | Watch a video from a URL or file: frames plus a timestamped transcript, or Gemini watching the whole video when a `GEMINI_API_KEY` is set. Needs Python 3.10+, ffmpeg and yt-dlp. |
| `caveman` | Shorter chat replies: answer first, no filler, every technical fact kept. Anything written to files, commits or messages stays in normal prose. Off with "stop caveman" or "normal mode". |
| `team-guide` | The front door: when someone has not named a skill, it asks what they are working on, picks the team or skill from `catalog.md` (generated from the plugins by `scripts/build-catalog.mjs`), uses `find-skills` when nothing fits, and drafts a row for the team's skill log in `Geniotek-Software/team-skills`. |
| `find-skills` | Search the open skills ecosystem (`npx skills find`) and install a vetted skill. A skill found this way joins this toolkit, with its source and licence in `THIRD_PARTY.md`, before any app relies on it. |
| `agent-browser` | Browser automation for AI agents: open pages, read content as compact accessibility snapshots, click, fill forms, screenshot. Uses Chrome via the agent-browser CLI. Use for JavaScript-rendered pages, login flows, dynamic content, or visual checks. Prefer over webfetch when interaction is needed. |
| `obscura` | Headless browser for AI agents and web scraping: fetch/render pages, screenshots, parallel scraping, CDP server, MCP server. No Chrome needed. Use for cloud/VPS deployment, stealth scraping, or when Chrome is unavailable. Prefer agent-browser when you need the user's real Chrome sign-ins. |
| `decide` | Weigh any choice put to the project's owner or made for them: the aspects to check, pros and cons, one recommendation, reasoning as bullets, and an ask they can answer with one letter. Reads the owner's principles and overrides from the project's `context/decide/` and logs new overrides there; the replay test is `evals/decide/run.py`. Plain markdown, so Codex and other models follow it too. |
| `orchestrator` | Make the project's main chat the orchestrator: every task runs as its own worker on its own `task/<slug>` branch, reports back when it stops, and is merged and closed by the main chat. Maps each step to Claude Code cloud, Claude Code local and Codex. |

**Install:** `/plugin marketplace add yeunglee95-gif/Agent-Teams`, then `/plugin install toolkit@agent-teams`. Where plugins do not install (cloud sessions), copy `skills/*` into the app's `.claude/skills/` from one pinned commit. Codex reads the same folders: copy `skills/*` into the project's `.agents/skills/` or `~/.codex/skills/`.
