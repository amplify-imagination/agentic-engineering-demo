# claude-agents-demo

Tiny demo app for the **Claude Agents** YouTube series (EP01 — Agent Fundamentals).
It contains intentional, real issues so on-camera reviews return genuine findings:
- `src/auth/login.js` — hardcoded secret, SQL string concatenation, loose password compare, non-expiring token
- `src/api/users.js` — no pagination, N+1 query
- `src/utils/` — `slugify` duplicated across two files

`.claude/` shows the agent approaches from the episode:
- `skills/security-review/SKILL.md` — a saved reusable prompt (run with `/security-review`)
- `agents/security-auditor.md` — a tool-limited specialist (read-only via the `tools` field)
- `../CLAUDE.md` — always-on review protocol
