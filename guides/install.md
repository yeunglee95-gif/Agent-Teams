# Install Agent Teams

**Every person at Geniotek installs Agent Teams once in the AI tool they use, then gets its teams and skills in every session.** The skills work the same in Claude, Codex and Antigravity. The roles (agents) and the dev team's build loop run fully only in Claude Code; in other tools the session reads a role's file and follows it.

You need GitHub access to `yeunglee95-gif/Agent-Teams` (ask Jase) and, for the clone-based steps, Git. Start every task the same way: describe what you are working on, and the `team-guide` skill asks what it needs and picks the team or skill. To check it loaded, ask: "which Agent Teams skills do you have?"

## Claude Code (terminal, desktop or web)

```
/plugin marketplace add yeunglee95-gif/Agent-Teams
/plugin install toolkit@agent-teams
```

Then add the teams your work needs, the same way: `dev-team`, `design-team`, `media-team`, `forge`. Update with `/plugin marketplace update agent-teams`. Skills then work as slash commands, for example `/team-guide`.

**Cloud sessions (claude.ai/code)** do not install plugins from a repo's settings. The environment's setup script installs them instead, from the Agent-Teams checkout attached to the session: `bash Agent-Teams/tools/install-plugins.sh toolkit dev-team design-team media-team forge`. Jase's own environment does this already.

## Codex (CLI or IDE)

```
codex plugin marketplace add yeunglee95-gif/Agent-Teams
codex plugin add toolkit@agent-teams
```

Add teams the same way (`codex plugin add design-team@agent-teams`), and update with `codex plugin marketplace upgrade`. Codex reads this repo's marketplace file directly; verified with Codex CLI 0.177.3 on 2026-12-12.

## Antigravity (Windows)

Clone once, then copy the skills into Antigravity's skills folder (`%USERPROFILE%\.gemini\config\skills`):

```
git clone https://github.com/yeunglee95-gif/Agent-Teams.git %USERPROFILE%\Agent-Teams
powershell -ExecutionPolicy Bypass -File %USERPROFILE%\Agent-Teams\tools\install-skills.ps1 antigravity
```

To update: `git -C %USERPROFILE%\Agent-Teams pull`, then run the second line again. To install only some teams, list them after `antigravity`, for example `... antigravity toolkit design-team`. On macOS or Linux use `bash tools/install-skills.sh antigravity` instead. A skill you added yourself under the same name is never overwritten.

## ChatGPT (chat app)

ChatGPT Business and Enterprise accept skills: an admin imports this repo as a plugin marketplace once and it syncs daily, or a person uploads one skill under Plugins, Skills, Add. Not set up yet; ask Jase before uploading company skills.

## When a skill helps or fails

Tell your session. The `team-guide` skill drafts a row for the team's skill log (`Geniotek-Software/team-skills`), and Jase's Agent-Teams session turns those rows into changes. Nobody else edits Agent Teams, so every tool always gets the same version.
