---
name: root-cause-debugging
description: Use for any bug, failing test, red gate or behavior that differs from the spec, before proposing a fix.
---

# Root-cause debugging

No fix before the cause is found, even when the cause looks obvious. A fix aimed at a symptom moves the bug somewhere else.

## Before any source edit

1. **Run a command that shows the bug red.** It drives the real code path and asserts the exact symptom, so it goes green once fixed ("runs without crashing" is not enough). Make it deterministic and fast; for a flaky bug, loop it until it fails often. If you cannot build one, stop and ask for what would let you (access, a captured log, permission to add logging).
2. **Write three to five ranked, falsifiable hypotheses** as a numbered list ("if X is the cause, changing Y makes it go away"), in the notes file your brief names or in your reply text. Thinking it through does not count, and an obvious cause is where anchoring happens.

Then test the hypotheses in order, one variable at a time. Tag every temporary debug log with one prefix (for example `[DEBUG-a4f2]`) and grep it out before you finish.

## Fix

- A test that reproduces the bug fails first (the `tests-first` skill). If no seam lets a test catch the real bug, report that as a finding.
- One change, aimed at the cause. No "while I'm here" edits.
- Re-run the test, the suite and the step 1 command (the `verify-before-done` skill), and check whether the same cause breaks anything else the report did not mention.
- Report the evidence in this shape, and name the hypothesis that held in the commit message:

  ```
  Red: `<the step 1 command, exactly as run>` -> <its red output>
  Hypotheses, ranked before testing: 1. ... 2. ... 3. ... Held: <number>
  Green: `<the same command>` -> <its output after the fix>
  ```

## Three strikes

If three fixes have failed, or each fix reveals a new problem somewhere else, stop: the design is wrong, not the fix. Report each attempt and hand the question to the architect.

## Never

A retry, a settle wait, a wider limit or a weaker assertion to make a red go green. A red gets a cause or stays recorded as red.

## Source

Adapted from `systematic-debugging` in obra/superpowers (MIT, Copyright (c) 2025 Jesse Vincent), commit 8ca22dba9a94f28898bbce59f2537ff4d87c747d, license `../../licenses/obra-superpowers-MIT.txt`; and `skills/engineering/diagnosing-bugs/SKILL.md` in mattpocock/skills (MIT, Copyright (c) 2026 Matt Pocock), commit 49dd158d1076134a641b33efb035946536778336, license `../../licenses/mattpocock-skills-MIT.txt`. Cut to the red-first and ranked-hypotheses rules after a 2026-12-12 retest showed the long playbook added cost without better outcomes.
