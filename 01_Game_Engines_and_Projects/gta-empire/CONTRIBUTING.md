# Contributing

Thanks for helping build RJ Business Solutions World. This is a private, proprietary project: contributions are by invitation, and everything you contribute becomes the property of RJ Business Solutions (see [LICENSE](LICENSE)).

## Workflow

1. Branch from `main`: `feat/<short-name>`, `fix/<short-name>` or `docs/<short-name>`.
2. Keep each pull request to one change, and fill in the PR template.
3. CI must pass: Lua syntax, resource manifests, and the secrets guard.
4. A code owner reviews and merges.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat(rj-banking): add transfer receipts
fix(rj-core): keep the minus sign in RJFormatMoney
docs: refresh setup guide
```

## Resource standards

Every resource in `server/resources/` follows the same shape:

```text
rj-example/
├── fxmanifest.lua     fx_version 'cerulean', lua54 'yes', author, description, version
├── client/            client scripts only
├── server/            server scripts only (all money, items, permissions)
└── shared/            config and pure helpers
```

- **Names:** resources are `rj-<area>`; events are `rj-<area>:<side>:<action>` (for example `rj-banking:server:transfer`).
- **Server authority:** validate every argument in a server event (type, range, ownership) before acting on it.
- **SQL:** `oxmysql` with `?` parameters only.
- **Style:** 4-space indent, `local` by default, no new globals unless a shared API needs one (prefix it `RJ`).
- **Config:** tunables go in `shared/config.lua`, never as magic numbers in logic.

## Assets and branding

- No real sports, clothing, car or Rockstar logos in artwork or in-game assets.
- README images go in `docs/images/` as web-size JPGs (about 1600 px wide or less).
- Large binaries (source GLBs, Blender files) stay out of git. Only streamed game files go in `stream/`.

## Secrets

Never commit license keys, passwords, tokens or `.env` files. Use `server/server.cfg.local` (git-ignored) for real values.
