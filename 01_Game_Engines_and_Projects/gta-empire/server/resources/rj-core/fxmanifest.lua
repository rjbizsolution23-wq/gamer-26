fx_version 'cerulean'
game 'gta5'

author 'RJ Business Solutions <rjbusinesssolutions.org>'
description 'RJ Core — Base framework bridge and utilities for GTA Empire'
version '1.0.0'

shared_scripts {
    '@es_extended/imports.lua',
    'shared/config.lua',
    'shared/utils.lua'
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/main.lua',
    'server/events.lua'
}

client_scripts {
    'client/main.lua',
    'client/events.lua',
    'client/notifications.lua'
}

lua54 'yes'
