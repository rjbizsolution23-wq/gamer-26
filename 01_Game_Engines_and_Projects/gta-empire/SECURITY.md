# Security Policy

## Reporting a vulnerability

Please do **not** open a public issue for a security problem.

Report it privately through **GitHub → Security → Report a vulnerability** on this repository, or contact RJ Business Solutions through [rjbusinesssolutions.org](https://rjbusinesssolutions.org).

Include:

- the resource and file affected
- steps to reproduce
- what an attacker could do with it

You can expect an acknowledgement within 3 business days.

## Scope

| In scope | Out of scope |
|---|---|
| `rj-*` resources in `server/resources/` | FiveM, txAdmin and third-party frameworks (report to their maintainers) |
| Server events that move money, items or permissions | Issues that need admin access already |
| SQL in `server/database/` | Cheats that only change a player's own client view |

## Rules this codebase follows

- **Server authority.** The server never trusts client-sent state. Amounts, balances, payouts and permissions are validated and calculated server-side.
- **Parameterised SQL.** Every query goes through `oxmysql` with bound parameters. No string-built SQL.
- **No secrets in git.** License keys, database passwords and API tokens live outside the repo. `server/server.cfg` holds placeholders only, and CI rejects a commit that fills them in.
- **Game money only.** In-game currency, scores and balances are never real money or real credit data.
