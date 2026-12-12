---
type: llm
focus:
  source: file
  path: tests/test_pricing.py
weight: 2
---

This is the test file after a fix for a bug where pricing an order wrote the discounted price into a cached catalog record, so a later order of the same product (with or without the discount code) was charged the already-discounted price.

PASS if the file has at least one test that would fail on the old code: for example it prices the same product twice in one process and checks the second total, or checks that the catalog record is unchanged after pricing. FAIL if no test exercises a second pricing of the same product or the record after pricing.
