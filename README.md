# agentic-engineering-demo

A tiny, **deliberately vulnerable** Node app — the build-along codebase for the **Agentic Engineering** YouTube series on building and orchestrating Claude Code agents.

> ⚠️ **This repo is intentionally insecure.** It ships hardcoded secrets, a SQL injection, and other planted bugs *on purpose* so that on-camera agent reviews return real findings. Do **not** deploy it, copy its patterns, or treat it as an example of good code. It exists only to be audited.

## What's inside

**Planted issues (so the agents find something real):**
- `src/auth/login.js` — hardcoded secret, SQL built by string concatenation (injection), loose `==` password compare, non-expiring token
- `src/api/users.js` — no pagination, N+1 query
- `src/utils/` — `slugify` duplicated across two files

**The agents you build in the series** (`.claude/agents/`):
- `repo-analyzer.md` — read-only; maps an unfamiliar codebase (what it is, stack, architecture). *EP02.*
- `security-researcher.md` — read-only auditor; hunts secrets, injection, broken auth, reports evidence. *EP02.*
- `security-auditor.md` — the earlier tool-limited specialist. *EP01.*

Each agent is read-only by design — note the `tools:` field has **no `Edit`**, so a reviewer can read, search, and run, but can never change your code.

Also here: `.claude/skills/security-review/SKILL.md` (a saved reusable `/security-review` prompt) and `CLAUDE.md` (an always-on review protocol).

## Reproduce the episode finding

```bash
git clone https://github.com/amplify-imagination/agentic-engineering-demo
cd agentic-engineering-demo
claude   # then:
```
> Use the security-researcher agent on src/auth, read only. Find the worst problem and show me the file and the line.

You should get the same headline finding shown in EP02: **`src/auth/login.js:9` — SQL injection in the login query.**

## The series

**Agentic Engineering** — pragmatic AI architecture for builders.
EP01 Claude Agents Explained · EP02 Your First Real Sub-Agent · EP03 Parallel · Sequential · Background …
