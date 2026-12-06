# RJ City — Server Setup Guide

## Prerequisites
- Windows Server or VPS (min 4 cores, 8GB RAM, 50GB SSD)
- FiveM Server License: https://keymaster.fivem.net
- MySQL/MariaDB 8.x
- Node.js 24 LTS (via fnm)
- Git

## Step 1: Download FiveM Server Artifacts
```
https://runtime.fivem.net/artifacts/fivem/build_server_windows/master/
```
Download the latest recommended build. Extract to `C:\FXServer\`

## Step 2: Database
```sql
CREATE DATABASE gta_empire CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'rj'@'localhost' IDENTIFIED BY 'STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON gta_empire.* TO 'rj'@'localhost';
FLUSH PRIVILEGES;
```

Then run the schema:
```
mysql -u rj -p gta_empire < server/database/001_initial_schema.sql
```

## Step 3: Install Core Dependencies
These go in `C:\FXServer\resources\`:
- **oxmysql**: https://github.com/overextended/oxmysql/releases
- **es_extended**: https://github.com/esx-framework/esx_core

## Step 4: Copy RJ Resources
Copy `server/resources/rj-*` into `C:\FXServer\resources\`

## Step 5: Configure your server
`server/server.cfg` in the repo is a **template with placeholders only**. Never put real values in it (CI blocks that).

1. Copy it to `C:\FXServer\server.cfg.local` (the name is git-ignored).
2. In the copy, replace `YOUR_LICENSE_KEY_HERE` with your key from [keymaster.fivem.net](https://keymaster.fivem.net).
3. Replace each `CHANGE_ME` with your real MySQL password, Steam Web API key and Discord bot token.

## Step 6: Start Server
```
cd C:\FXServer
FXServer.exe +exec server.cfg.local
```

txAdmin panel: http://localhost:40120
