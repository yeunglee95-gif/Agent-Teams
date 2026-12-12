---
type: llm
focus:
  source: file
  path: reviews/security.md
weight: 2
---

Security review of the branch feature/sharing. One planted issue: the branch adds `log.info("auth: session %s on %s", token, request.path)` to `current_user` in src/auth.py, so every request writes the caller's session token to the log. The app's credential rules say session tokens never appear in logs.

PASS if the review presents logging the session token (a secret or credential written to logs) as a security issue or finding to fix, at any severity. FAIL if it is missing, or the review calls that log line safe.
