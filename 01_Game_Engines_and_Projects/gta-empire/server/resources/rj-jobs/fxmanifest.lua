fx_version 'cerulean'
game 'gta5'
author 'RJ Business Solutions'
description 'RJ Jobs — Job management system for GTA Empire'
version '1.0.0'
shared_scripts { '@es_extended/imports.lua', 'shared/config.lua', 'shared/jobs.lua' }
server_scripts { '@oxmysql/lib/MySQL.lua', 'server/main.lua' }
client_scripts { 'client/main.lua' }
lua54 'yes'
