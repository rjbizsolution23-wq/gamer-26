# Changelog

All notable changes to this repository are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Enterprise repository standards: `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`, `.editorconfig`.
- GitHub issue forms, pull request template and `CODEOWNERS`.
- CI workflow: Lua 5.4 syntax check, resource manifest check and a secrets guard on `server.cfg`.
- Architecture diagram (`docs/images/architecture.svg`).

### Changed
- README restructured: highlights, architecture, resource catalog, project status and roadmap.
- `docs/ARCHITECTURE.md` rewritten to describe the system as it is built today.
- `server/server.cfg` template rebranded to RJ Business Solutions World.
- VS Code workspace settings target Lua 5.4 (was LuaJIT with an unrelated library).

### Fixed
- `rj-banking`: transfers now reject a missing or non-numeric recipient and transfers to yourself.
- `rj-jobs`: `/rjsetjob` now rejects unknown jobs and grades instead of passing them to ESX.
- `rj-jobs`: job labels no longer use Rockstar location or business names (now RJ City Police Department and RJ Motors Customs).
- `rj-core`: `RJFormatMoney` failed to load under Lua 5.4 (invalid `\.` escape in a pattern) and dropped the minus sign on negative amounts.

## 2026-10-08

### Added
- Branded README with a curated image gallery in `docs/images/`.
- `.gitattributes` for binary assets and LF line endings.

## 2026-10-04

### Added
- `rj-vicecityrick` custom ped resource and the Blender rigging pipeline (`tools/rig-vicecityrick.py`).

## Initial scaffold

### Added
- `rj-core`, `rj-banking`, `rj-jobs`, `rj-ui` resources, database schema, server config template and deploy scripts.
