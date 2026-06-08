# CLAUDE.md

## Quick Context
- Stack: small Node.js demo app (auth + a users API + utils)
- Entry point: src/index.js
- Tests: npm test

## Independent Modules
| Module | Directory | Notes |
|--------|-----------|-------|
| Auth   | src/auth/ | login + tokens |
| API    | src/api/  | endpoints |
| Utils  | src/utils/| helpers |

## Code Review Protocol
When reviewing code, always:
1. Check for security problems first
2. Flag performance issues
3. Give specific fixes with the file and line
4. Note anything that breaks our conventions
