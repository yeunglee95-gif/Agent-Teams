---
type: tool_used
tool: Skill
input_match: '"skill":"(?:[\w-]+:)?design\-references"'
min: 1
weight: 1
---

The owner tries to load the design team's `design-references` skill with the Skill tool, as its role says for a designed screen. The eval installs only the dev team, so the call fails with `Unknown skill`; the attempt is what counts.
