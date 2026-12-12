# Hardware PC setup: Antigravity, KiCad and Solid Edge

For anyone at Geniotek who builds hardware or firmware with an AI agent. **Hardware and firmware run in Google Antigravity on your own Windows PC**, because KiCad, Solid Edge and USB devices live there. Software stays in Claude Code (Jase, 2026-12-11). Written 2026-12-11; where a step could not be checked from here, it says so.

## 1. Base tools

1. **Git for Windows** (git-scm.com), then sign in to GitHub. Every hardware project is a GitHub repo, so Claude Code sessions can read and review it too.
2. **Python 3.12** (python.org, tick "Add to PATH").
3. **KiCad 10** (kicad.org/download/windows, 10.0.8 at the time of writing).
4. Open a new terminal and run `kicad-cli version`. If it is not found, add KiCad's `bin` folder to PATH (usually `C:\Program Files\KiCad\10.0\bin`; check the folder exists first), then open a new terminal and try again.

## 2. Antigravity

1. Install Antigravity from antigravity.google and sign in.
2. Open the project's repo folder as the workspace.
3. **Rules:** put the project's rules in `AGENTS.md` at the repo root (template below). If Antigravity does not follow it, paste the same text as a workspace rule under its Customizations, Rules.
4. **MCP servers** go in the workspace file `.agents/mcp_config.json`, or the global `%USERPROFILE%\.gemini\config\mcp_config.json`. The IDE's MCP Store can also add them.
5. **Skills:** Antigravity reads global skills from `%USERPROFILE%\.gemini\config\skills` and project skills from `.agents\skills` (antigravity.google/docs/skills, checked 2026-12-12). Install Agent Teams' skills there with [install.md](install.md) § Antigravity.

## 3. Stage 1: KiCad with no MCP server (start here)

The agent edits KiCad's own text files and checks every change with `kicad-cli`. In one author's tests this beat their own KiCad MCP plugin (18 of 18 edits right against 3 of 18, on small designs).

`AGENTS.md` template for a hardware repo:

```markdown
# Rules for this hardware repo
- After every schematic edit run: kicad-cli sch erc --output out/erc.rpt <file>.kicad_sch
- After every PCB edit run: kicad-cli pcb drc --output out/drc.rpt <file>.kicad_pcb
- Fix every error before the next change; report warnings you keep, with a reason.
- Never edit files under libraries/ or KiCad's own libraries; add parts to the project library.
- Export a BOM with kicad-cli sch export bom and check every part has a manufacturer part number.
- Commit after each working step, with a message that says what changed.
- Ordering boards or parts spends money: never place an order. The owner does.
```

A first task to give the agent: "Draw a USB-C powered board with a 3.3 V regulator, one status LED and a header for a sensor, then run ERC and fix what it finds." It teaches the parts that every later board reuses.

## 4. Stage 2: KiCAD-MCP-Server (later)

Once Stage 1 feels easy, add **mixelpixx/KiCAD-MCP-Server** (MIT, needs KiCad 9 or 10) for parts search on JLCPCB and autorouting. Follow its README for the install and the exact `mcp_config.json` entry. Autorouting uses Freerouting, which needs Java. Its live control of an open KiCad window is marked experimental.

## 5. Enclosures and mechanical

- **Agent-written parts:** `pip install build123d`. The agent writes the part in Python and exports STEP, which you open in Solid Edge for drawings and production.
- **Solid Edge directly (stretch):** tylerwagler/solidedge-mcp (MIT, Solid Edge 2025 or 2026) drives Solid Edge through its Windows API. Its README lists 49 operations that do not work yet, including assembly patterns, so keep Solid Edge in charge.
- **SolidCraft** (open source, has its own MCP server) is worth a try for simple parts. Its README calls it "early but usable for simple parts", so it does not replace Solid Edge yet.

## 6. Exterior design and renders

Sketch first, as you do now. Then **Vizcom** (browser, free Starter tier) turns sketches into concept renders. For final renders, KeyShot is the paid option and Blender the free one, used by hand. The blender-mcp server was rejected for running any code the agent sends and for its tracking.

## 7. How the work stays visible

Push each step to the project's GitHub repo. The project's Forge board and `MEMORY.md` decisions are kept the same way as for software, so a Claude Code session can review a board, write the video script about it, or plan the next step from the same records.
