# Changelog

## 0.6.1 (2026-12-12)

- Renderer 1.7.1, from OS Flow's first move to 1.7 (92 done rows from before stages, 64 queued or later): work with no `merge_ref` no longer floods the kanban. Building holds running and needs-you rows only. Queued, later and parked rows fold under **Not started (N)**, and done rows that were never staged fold under **Done before stages (N)**, both closed below the board.
- "Marked done, not live" shows only when `stages` proved a stage short of live, never on a row it could not check.
- `stages` writes building only on running and needs-you rows with no `merge_ref`, and clears a building stage that 0.6.0 wrote on work not started. No contract change.
- Tests: 24 pass, one new, and the kanban render now runs on a board with both cases.

## 0.6.0 (2026-12-12)

- Contract 1.7 and renderer 1.7.0: the board shows where each work row's code is, proven from git and the deploy runs (Jase 2026-12-12, OS Flow a-392). OS Flow called work done when it merged into a ground branch; 1,161 commits sat on ground A, never live, and the board could not show it.
- A work row carries `merge_ref` (its branch, then the commit it merged as). `node forge/forge.mjs stages` writes `stage` (building, in-review, in-ground, on-main, live or unknown), `stage_checked` and `stage_note`, using `project.grounds` and `project.deploy`. Nothing is upgraded on assumption: without `gh` or deploy config an on-main row stays on-main with a note, and anything unproven is unknown with the reason. Rules in the build spec 5.3d.
- `check` fails a done row whose stage is short of live, and a stage not written by `stages`. It warns on done rows with no proven stage and on an open row whose stage is over 7 days old. Boards below 1.7 are untouched.
- The board is split into pages under a tab row: Needs you (with Where the build is), Kanban, Team, Milestones, Decisions and Words, so nothing waits far down one long scroll (Jase, 2026-12-12). Needs you opens first; the address keeps `#page`, so a reload or a shared link opens the same page, and an ask link opens Needs you at that ask. The tab row scrolls sideways on its own on a phone.
- On a 1.7 board the Kanban page replaces the state table: the same work rows in one column per stage, with the area and urgent filters, each card showing its next step and open ask. Boards below 1.7 keep the state table on that page.
- The skill: set `merge_ref` when a row's code is pushed and when it merges, run `stages` before `build` and `sync` at each move, never write a stage by hand, and mark a row done only when it is live.
- Moving to it: `update`, set `forge` to `"1.7"`, add `project.grounds` and `project.deploy`, give open rows their `merge_ref`, then `stages`, `check`, `build` and `sync`.
- Tests: 23 pass, 7 of them new for stages, including one on a real temporary git repo and a render of the pages and kanban at 1280px and 390px.

## 0.5.0 (2026-12-05)

- Contract 1.6 and renderer 1.6.2: an open decision ask says why only Jase can decide it (OS Flow brief 2026-11-29, Jase 2026-12-05). `jase_only: {category, because}`, with category `red`, `money`, `outward`, `irreversible`, `lowered-bar` or `reserved`; the board shows the because as Why only you. `check` fails a 1.6 board's open decision ask without it and warns on an older one, so old boards pass until they move to 1.6. It warns when the recommended option says `needs_jase: false`. On OS Flow sessions had opened asks for a designer's picks and a release choice that were theirs to take.
- The skill: a reversible choice is decided by the session, logged in memory and added to `decisions` with `by: "agent"`, never an ask.
- Moving to it: `update`, set `forge` to `"1.6"`, add `jase_only` to each open decision ask (or decide it and log it), then `check`, `build` and `sync`.
- Tests: 16 pass, 5 of them new for who decides.

## 0.4.1 (2026-11-25)

- Renderer 1.6.1: database chunks are cut where the records say, not by position (Jase, 2026-11-25). A chunk ends after a record whose key hashes to 0 mod 25 (60 records at most), and `meta.order` keeps chunk order, so a record added at the top, the bottom or the middle rewrites only its own chunk. On OS Flow's board a new decision rewrote all 21 decision chunks; now it rewrites 1. Boards written by 1.6.0 still read back in order.
- Moving to it: `update`, `build`, republish the shell, then `sync`. The first sync replaces every chunk once.
- Tests: 11 pass, including the page's assembly matching the tool's on the same data.

## 0.4.0 (2026-11-22)

- Contract 1.5 and renderer 1.6.0: a board can keep its records in the published page's own database (`project.store: "db"`, build spec 5.3c; Jase, 2026-11-20, OS Flow a-237 "b"). `sync` writes only the changed chunks as `ArtifactData` batches and `sync --record` saves their versions, so a moved ask costs a data write instead of a republish (about 440k tokens on OS Flow). `build` makes a database board's page a shell; boards without `store` embed as before.
- `rows` prints one line per live row, and the skill's first step walks that instead of reading the whole file: small changes by id, never a rewrite (Jase, 2026-11-20).
- Tests in `master/forge.test.mjs`: 8 pass, including the renderer drawing from a database and from embedded data. Checked live on 2026-11-22 against a throwaway page: a first load of 4 documents, then a one-ask change that wrote one 2.6 KB chunk, read back with the same content.

## 0.3.3 (2026-11-20)

- Renderer 1.5.2: a step's link reads as text, at the step's own size with a coral underline and a small arrow, instead of a white pill button (Jase, 2026-11-20). The pills drew the eye away from the steps.

## 0.3.2 (2026-11-20)

- `update` without `FORGE_MASTER` looks for the master in an `Agent-Teams` clone beside the project, at `plugins/forge/master`, instead of the Claude OS folder, which is removed (Jase, 2026-11-20). Project copies of `forge.mjs` pick this up at their next `update`.

## 0.3.1 (2026-11-20)

- Renderer 1.5.1: open asks group under Answer now, Answer soon and Answer later, in id order inside each group, so the numbers no longer jump (Jase, 2026-11-20). A Jump to row lists every open id; a tap opens its fold and scrolls to it. An overdue default keeps its tag and the banner instead of moving to the top. The ROADMAP block uses the same order.

## 0.3.0 (2026-11-20)

- Renderer 1.5.0: every open ask shows its steps unfolded under What to do, with a link button on each step that has a page (Jase, 2026-11-20). A decision's options become step 1 and a look's names step 1; the last step is the reply, linking the build chat. The reasoning folds under "Why we suggest this", a default reads "If you do nothing", and the never-paste-a-password note shows only on steps that mention a password, secret, key or token.
- Asks are written in the caveman voice: a title of 10 words or fewer, a `why` of two sentences at most, every sentence 20 words or fewer, no em dash (build spec 5.2). `check` warns on each breach.
- `check`'s sentence counter skips abbreviations such as "e.g." and counts a stop before a closing quote or bold mark. Older guides that end in an unlinked "reply in the build chat" step get the chat link, and get no second reply step.
- `update` now copies the `/forge` skill from this plugin into the project's `.claude/skills/forge/`; it had looked only in the old Claude OS layout, so project copies went stale. A project on 1.4.x runs `update` twice: the first run still uses its old script, which skips the skill.

## 0.2.0 (2026-11-12)

- Renderer 1.4.2: the stale banner shows only while an open ask's default date has passed, and names those asks, instead of after 24 hours (Jase, 2026-11-12). Under the move rule a quiet board is current, so the age banner misled. The stamp still shows the board's age. `check` drops its 24-hour warning; its overdue-default warning covers the new rule.
- The renderer's head comment names this plugin as the master.

## 0.1.0 (2026-11-12)

- First version, moved from Claude OS `00_Resources/forge/` at `13f1038`: renderer 1.4.1, schema 1.4, `forge.mjs`, the example, the build spec and the lifecycle map, unchanged apart from the two lines below. The `/forge` skill comes from Claude OS `.claude/skills/forge/SKILL.md` at the same commit.
- The skill's rule for when the board moves changed (Jase, 2026-11-12): only for asks, decisions and milestones, with live progress in the crew-progress status file, replacing the run after every completed task and deploy. Its paths now point at this plugin's `master/` folder.
- The build spec's folder section and decisions table, and the lifecycle map's master node, now name this plugin as the master.
- The master README became this plugin's `README.md`.
