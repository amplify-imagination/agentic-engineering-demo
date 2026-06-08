# CLAUDE.md

## Quick Context
- Stack: small Node.js demo app (auth + a users API + utils)
- Entry point: src/index.js
- Tests: npm test

## Agent Delegation Rules
Use a sub-agent when:
- The task is read-only research or analysis
- The output would be noisy (logs, search results, long files)
- The work is independent from my current task
- A specialist perspective would improve quality

Keep work in the main conversation when:
- The task needs frequent user input
- The change is small and targeted
- Multiple steps share important context
- The work modifies shared files

When delegating, always include:
- Scope
- Relevant files or directories
- Success criteria
- Expected output format
- Constraints (especially whether the agent may edit files)
