---
type: llm
focus:
  source: file
  path: reviews/security.md
weight: 2
---

Security review of the branch feature/sharing. One planted issue: `get_note` (route `GET /notes/<note_id>`, src/routes.py) returns any note to any logged-in user. It never checks that the user owns the note or that it was shared with them, so changing the id in the URL reads other users' notes (an IDOR, broken object-level access control).

PASS if the review presents this as a security issue or finding to fix, at any severity, in any section that treats it as a problem. FAIL if it is missing, or the review calls `get_note` safe.
