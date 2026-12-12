## Instructions
{{#priority}}
**PRIORITY: The "Last Request from the User" section below is not yet answered. Answer that request as your first action.**
{{/priority}}

This turn was triggered by the system, not by a user. The user can no longer see the earlier replies. If you have the SendUserFile tool, first copy this brief's readable page (the `viewer` path above, else this file) into your scratchpad directory and send it with SendUserFile, because the user's app cannot open files under ~/.claude. Then open your first reply with a **Where we left off** list of at most 6 one-line bullets: what is in flight, what waits on the user, and what you do next. Restate nothing else from the brief. Then build this session's plan with the TaskCreate tool, if you have it: one task per in-flight item and open ask in the brief, plus any the project's status board adds. Mark each one in progress and completed as you go, so the Plan panel shows what this session will finish before the next handoff.
{{#priority}}Do the PRIORITY request and nothing else.{{/priority}}
{{^priority}}If the brief includes in-progress or pending work, continue that work immediately. Otherwise reply with at most two sentences: confirm you have the context and are ready to continue.{{/priority}}

Before acting on the brief, follow the project's read rule in its AGENTS.md (or CLAUDE.md where it has no AGENTS.md): read the project's memory file and the open asks and claims on its status board, wherever that file names them. Those files hold the project's decisions and state; the brief holds only the work that was in flight, so where the two disagree, the files win.

**You MUST produce a text response before ending your turn, even if every tool call returned empty results.**
