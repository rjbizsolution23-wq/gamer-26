fx_version 'cerulean'
game 'gta5'
author 'RJ Business Solutions'
description 'RJ Banking — Full banking system for GTA Empire'
version '1.0.0'
shared_scripts { '@es_extended/imports.lua', 'shared/config.lua' }
server_scripts { '@oxmysql/lib/MySQL.lua', 'server/main.lua', 'server/transactions.lua' }
client_scripts { 'client/main.lua', 'client/atm.lua' }
lua54 'yes'
