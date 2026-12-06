# RJ City — Architecture

<p align="center"><img src="images/architecture.svg" alt="System architecture" width="100%"></p>

Players connect to one self-hosted FXServer. txAdmin supervises it, and the `rj-*` resources keep all state in MariaDB through `oxmysql`. This repository is the source of truth for those resources. `scripts/deploy-resources.ps1` copies them into the server.

## Components

| Component | Role | Technology |
|---|---|---|
| Game client | What players run; renders the world and NUI screens | FiveM client |
| FXServer | Runs every resource; the authority for game state | Cfx.re server, Lua 5.4 |
| txAdmin | Start, stop, restart, logs, bans | Bundled with FXServer |
| Framework | Player objects, accounts, jobs | `es_extended` (ESX) |
| Database | Persistent state | MariaDB / MySQL via `oxmysql` |
| NUI | In-game HTML screens (HUD, bank, notifications) | HTML, CSS, JS in `rj-ui` |

## Resources and load order

Resources start in this order (see `server/server.cfg`):

| # | Resource | Depends on | Exposes |
|---|---|---|---|
| 1 | `rj-core` | `es_extended`, `oxmysql` | Shared helpers (`RJFormatMoney`, `RJClamp`, JSON helpers); client exports `GetPlayerData`, `IsPlayerLoaded`; `rj-core:client:notify` |
| 2 | `rj-banking` | `es_extended`, `oxmysql` | Server events `rj-banking:server:deposit`, `:withdraw`, `:transfer`, `:getHistory`; NUI callbacks `bank:*` |
| 3 | `rj-jobs` | `es_extended`, `oxmysql` | Job catalog (`shared/jobs.lua`), synced to the database on start; payday loop; admin `/rjsetjob` |
| 4 | `rj-ui` | none | NUI page for the HUD and notifications |
| 5 | `rj-vicecityrick` | none | Streams the custom character model; `/vicecityrick` |

## Data model

| Table | Purpose | Key columns |
|---|---|---|
| `rj_transactions` | Ledger of every money movement | `sender`, `receiver`, `amount`, `fee`, `type` (`transfer`, `deposit`, `withdraw`, `payday`, `purchase`), `created_at` |
| `rj_player_meta` | Per-player metadata | `identifier`, `playtime`, `warnings`, `last_seen` |
| `marketplace_products` | Reserved for a future script store | `slug`, `name`, `price_usd`, `category`, `version` |

Schema: [`server/database/001_initial_schema.sql`](../server/database/001_initial_schema.sql).

## Request flow: a bank transfer

1. The player submits the form in the NUI bank screen.
2. `rj-banking/client` receives the `bank:transfer` NUI callback and triggers `rj-banking:server:transfer`.
3. The server rejects a self-transfer, floors and range-checks the amount (`0 < amount ≤ MaxTransferAmount`), and checks the sender's balance and that the recipient is online.
4. The server applies the 1% fee, moves the money through ESX accounts and writes a row to `rj_transactions` (when `EnableLogs` is on).
5. Both players get a `rj-core:client:notify` toast.

The client never decides an amount, a balance or a result. It only asks.

## Design decisions

| Decision | Why |
|---|---|
| Server-authoritative state | Clients can be modified; every money, item and permission change is validated server-side |
| `oxmysql` with bound parameters | Async and maintained, and parameter binding prevents SQL injection |
| Lua 5.4 (`lua54 'yes'`) on every resource | Modern runtime, integer division, better performance |
| Config in `shared/config.lua` | Tunables (limits, fees, salaries) change without touching logic |
| Placeholder-only `server.cfg` | Secrets stay on the host in `server.cfg.local`; CI enforces it |
| Self-hosted | Full control of the city and its data |

## Related

- Live city framework notes: the production city, RJ Business Solutions World, runs on Qbox. The resources in this repo target ESX. A Qbox port is on the roadmap in the [README](../README.md#roadmap).
- Setup: [SETUP.md](SETUP.md)
