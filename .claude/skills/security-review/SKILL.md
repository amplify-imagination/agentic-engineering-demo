---
name: security-review
description: Review a file or folder for security problems and report findings by severity.
---

Review the target the user passes for security problems.

Check for:
- Hardcoded secrets or credentials
- SQL built by string concatenation (injection)
- Weak comparisons on auth values
- Tokens without expiry

For each finding report: file, line, severity (Critical/High/Medium/Low), and a one-line fix.
