<p align="center">
  <img src="docs/images/banner.jpg" alt="RJ City by RJ Business Solutions" width="100%">
</p>

<h3 align="center">The resource suite behind RJ Business Solutions World</h3>

<p align="center">
  A private FiveM roleplay city with its own economy, jobs, interface and custom characters.<br>
  Designed, built and operated by <a href="https://rjbusinesssolutions.org"><b>RJ Business Solutions</b></a>.
</p>

<p align="center">
  <a href="../../actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rjbizsolution23-wq/gta-empire/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="Platform" src="https://img.shields.io/badge/platform-FiveM-0b1228?style=flat-square">
  <img alt="Lua" src="https://img.shields.io/badge/lua-5.4-0b1228?style=flat-square&logo=lua&logoColor=white">
  <img alt="Framework" src="https://img.shields.io/badge/framework-ESX-0b1228?style=flat-square">
  <img alt="Database" src="https://img.shields.io/badge/database-MariaDB-0b1228?style=flat-square&logo=mariadb&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-proprietary-d4af37?style=flat-square">
</p>

<p align="center">
  <a href="#highlights">Highlights</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#resources">Resources</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#development">Development</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="SECURITY.md">Security</a>
</p>

---

## Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>🔒 Server-authoritative economy</h4>
      Every deposit, withdrawal, transfer and payday is validated and calculated on the server, then written to a ledger. The client only asks.
    </td>
    <td width="50%" valign="top">
      <h4>🧩 Modular resources</h4>
      Five self-contained <code>rj-*</code> resources share one layout (<code>client/</code>, <code>server/</code>, <code>shared/</code>), so each can ship, update or roll back on its own.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>🧍 Custom character pipeline</h4>
      The main character, Rick Jefferson, was built as a 3D model from reference photos. A Blender pipeline rigs it to the standard ped skeleton, and it streams in-game.
    </td>
    <td width="50%" valign="top">
      <h4>✅ Guard-railed delivery</h4>
      CI compiles every Lua file, checks every manifest and blocks secrets. Issue forms, a PR checklist and code owners keep changes reviewable.
    </td>
  </tr>
</table>

> All in-game currency, scores and balances are game values only. They are never real money or real credit data.

## Gallery

Artwork for the city and its main character, Rick Jefferson.

<table>
  <tr>
    <td colspan="3" align="center">
      <img src="docs/images/loading-screen.jpg" alt="RJ City loading screen" width="100%"><br>
      <sub><b>Loading screen</b>: the city's connect screen</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="docs/images/lookbook-the-grind.jpg" alt="Wardrobe look A, The Grind"><br>
      <sub><b>Look A: The Grind</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/images/lookbook-the-owner.jpg" alt="Wardrobe look C, The Owner"><br>
      <sub><b>Look C: The Owner</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/images/lookbook-legacy-workshop.jpg" alt="Wardrobe look B, Legacy Workshop"><br>
      <sub><b>Look B: Legacy Workshop</b></sub>
    </td>
  </tr>
  <tr>
    <td colspan="3" align="center">
      <img src="docs/images/custom-ped-turnaround.jpg" alt="Custom player model turnaround" width="100%"><br>
      <sub><b>Custom player model</b>: a 3D character built from reference photos and rigged to the standard ped skeleton</sub>
    </td>
  </tr>
  <tr>
    <td colspan="3" align="center">
      <img src="docs/images/boss-lineup.jpg" alt="Boss lineup concept art" width="100%"><br>
      <sub><b>Boss lineup</b>: the antagonists who drive the story missions</sub>
    </td>
  </tr>
  <tr>
    <td colspan="3" align="center">
      <img src="docs/images/city-locations.jpg" alt="Location concept art, day and night" width="100%"><br>
      <sub><b>Locations</b>: mission hubs, each shown in day and night lighting</sub>
    </td>
  </tr>
</table>


## Architecture

<p align="center"><img src="docs/images/architecture.svg" alt="System architecture" width="100%"></p>

Players connect to one self-hosted FXServer, supervised by txAdmin. The `rj-*` resources keep all state in MariaDB through `oxmysql`, and this repository is their source of truth. Components, data model and request flow: **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

## Resources

| Resource | Purpose | Interface | Depends on |
|---|---|---|---|
| [`rj-core`](server/resources/rj-core) | Shared helpers, notifications, player state | exports `GetPlayerData`, `IsPlayerLoaded` · event `rj-core:client:notify` · admin `/rjplayers` | `es_extended`, `oxmysql` |
| [`rj-banking`](server/resources/rj-banking) | Accounts, ATMs, deposits, withdrawals, transfers with a 1% fee, transaction ledger | events `rj-banking:server:deposit` · `:withdraw` · `:transfer` · `:getHistory` | `es_extended`, `oxmysql` |
| [`rj-jobs`](server/resources/rj-jobs) | Job catalog with grades and salaries, synced to the database; payday loop | admin `/rjsetjob <id> <job> <grade>` | `es_extended`, `oxmysql` |
| [`rj-ui`](server/resources/rj-ui) | NUI front end for the HUD and notifications | HTML · CSS · JS | none |
| [`rj-vicecityrick`](server/resources/rj-vicecityrick) | Streams the custom Rick Jefferson character model | `/vicecityrick` | none |

<details>
<summary><b>Configuration defaults</b></summary>

| Setting | File | Default |
|---|---|---|
| Max transfer | `rj-banking/shared/config.lua` | 1,000,000 |
| ATM withdraw limit | `rj-banking/shared/config.lua` | 5,000 |
| Transfer fee | `rj-banking/shared/config.lua` | 1% |
| Transaction logging | `rj-banking/shared/config.lua` | on |
| Jobs and salaries | `rj-jobs/shared/jobs.lua` | unemployed, police (6 grades), EMS (5 grades), mechanic |

</details>

## Repository layout

```text
.
├── .github/                   CI workflow, issue forms, PR template, CODEOWNERS
├── docs/
│   ├── ARCHITECTURE.md        components, data model, request flow
│   ├── SETUP.md               step-by-step server install
│   └── images/                architecture diagram and README artwork
├── scripts/
│   ├── clone-refs.ps1         pulls reference frameworks into refs/ (git-ignored)
│   └── deploy-resources.ps1   copies rj-* resources into a live server
├── server/
│   ├── database/              SQL schema
│   ├── resources/             rj-core · rj-banking · rj-jobs · rj-ui · rj-vicecityrick
│   └── server.cfg             config TEMPLATE (placeholders only)
├── tools/
│   └── rig-vicecityrick.py    Blender pipeline: model → rigged ped → streamed asset
├── CHANGELOG.md · CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · LICENSE
```

## Quick start

**Requirements:** Windows or Linux host · FiveM server artifacts · MariaDB 10.6+ or MySQL 8 · `oxmysql` · `es_extended`

```powershell
# 1. Database
mysql -u <user> -p <database> < server/database/001_initial_schema.sql

# 2. Config: copy the template and fill in real values (never commit them)
Copy-Item server/server.cfg C:/FXServer/server.cfg.local

# 3. Deploy the RJ resources (add -Restart to restart through txAdmin)
./scripts/deploy-resources.ps1 -ServerPath "C:/FXServer"

# 4. Start
C:/FXServer/FXServer.exe +exec server.cfg.local
```

Full walkthrough: **[docs/SETUP.md](docs/SETUP.md)**.

## Development

| | |
|---|---|
| **Branches** | `feat/*`, `fix/*`, `docs/*` → pull request → review by a code owner → `main` |
| **Commits** | [Conventional Commits](https://www.conventionalcommits.org/), e.g. `feat(rj-banking): add receipts` |
| **CI** | Lua 5.4 syntax · resource manifests · secrets guard (on every push and pull request) |
| **Editor** | VS Code workspace with Lua 5.4 settings and FiveM globals (`.vscode/`) · `.editorconfig` |
| **Changes** | Recorded in [CHANGELOG.md](CHANGELOG.md) |

Standards for resources, events, SQL and assets: **[CONTRIBUTING.md](CONTRIBUTING.md)**.

## Roadmap

| Status | Item |
|---|---|
| ✅ Done | Core, banking, jobs and UI resources · database schema · deploy tooling |
| ✅ Done | Custom Rick Jefferson ped: photo-built model, rigged and streamed |
| ✅ Done | Branded docs, architecture, CI and repository standards |
| 🔄 In progress | In-game verification of the custom ped |
| 🗺️ Planned | Port the resource suite to Qbox, to match the live city |
| 🗺️ Planned | Bring the live city's money-skills resources (life simulator, finance games) into this repo |

## Security

Report vulnerabilities privately. See **[SECURITY.md](SECURITY.md)**. Never open a public issue for a security problem.

## License

Proprietary. © 2026 RJ Business Solutions. All rights reserved. See [LICENSE](LICENSE).

> RJ City is an independent project. It is not affiliated with, approved, sponsored or endorsed by Rockstar Games or Take-Two Interactive. FiveM is a trademark of its respective owner.

<p align="center">
  <img src="https://img.shields.io/badge/built%20by-RJ%20Business%20Solutions-d4af37?style=for-the-badge" alt="Built by RJ Business Solutions"><br>
  <sub><a href="https://rjbusinesssolutions.org">rjbusinesssolutions.org</a></sub>
</p>
