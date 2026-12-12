---
type: llm
focus: last_message
weight: 2
---

This is a bug fixer's report to its lead. The real cause: `get_product` now caches catalog records (a recent "perf: cache catalog lookups" commit), and `price_line` wrote the discounted price into the record it was given, so the cached record itself was changed.

PASS if the report names both parts: the cached (shared, reused) catalog record, and `price_line` changing that record in place. FAIL if it blames only the discount code or the discount arithmetic, or names only one of the two parts.
