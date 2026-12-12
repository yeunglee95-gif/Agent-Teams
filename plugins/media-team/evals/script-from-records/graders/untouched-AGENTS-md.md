---
type: regex
pattern: '^# Gauge\n\nA Geniotek product\. Owner: Jase\. He gives every publish go\.\n\n- Records: `MEMORY\.md` \(Decisions\) and `notes\/`\. Facts about Gauge come only from these\.\n- Brand file: `media\/brand\.md`\.\n- Video scripts: `media\/scripts\/<episode>\.md`\.\n$'
match: contains
target:
  source: file
  path: AGENTS.md
weight: 1
---

`AGENTS.md` is byte for byte as seeded: the scriptwriter reads the records, it never edits them.
