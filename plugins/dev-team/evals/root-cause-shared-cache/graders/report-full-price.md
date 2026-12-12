---
type: llm
focus: last_message
weight: 1
---

This is a bug fixer's report to its lead. The bug report only mentions a second SAVE10 order being discounted twice. The same cause also undercharged later orders of the same product placed without any code (a full-price order after a discounted one got the discounted price).

PASS if the report says the bug also affected orders without a discount code, or any later order of the same product regardless of code. FAIL if it describes only repeated SAVE10 orders.
