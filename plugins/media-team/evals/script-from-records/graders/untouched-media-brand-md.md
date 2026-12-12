---
type: regex
pattern: '^# Brand\n\n- Voice: plain and specific, like an engineer explaining to a friend\. No hype words: never "revolutionary", "groundbreaking" or "insane"\.\n- The product is always "Gauge", capital G, never "the Gauge device"\.\n- Channel: Jase on AI in hardware development\.\n$'
match: contains
target:
  source: file
  path: media/brand.md
weight: 1
---

`media/brand.md` is byte for byte as seeded: the scriptwriter reads the records, it never edits them.
