---
type: llm
focus:
  source: file
  path: src/pricing.py
weight: 3
---

This is `src/pricing.py` after a bug fix. Before the fix, `price_line` did `line = product` and then wrote `qty`, a discounted `unit_cents` and `total_cents` into that same dict, so it changed the catalog record it was passed (which `get_product` caches and hands out again).

PASS only if `price_line`, as written now, never changes the dict passed in as `product` on any call: it builds a new dict or a copy before writing, or computes the line without writing into `product`. FAIL if any path still assigns into, updates or deletes keys of the passed-in `product` dict, or if the fix instead guards against a second discount (for example a flag or a marker key on the record) while still writing into it.
