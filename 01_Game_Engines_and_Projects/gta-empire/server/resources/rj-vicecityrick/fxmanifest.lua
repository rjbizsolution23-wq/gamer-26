fx_version 'cerulean'
game 'gta5'

name        'rj-vicecityrick'
description 'Vice City Rick — custom FiveM ped | RJ Business Solutions'
author      'Rick Jefferson <rickjefferson@rickjeffersonsolutions.com>'
version     '1.0.0'

-- Stream the .ydr + .ymt ped files
files {
    'stream/**',
}

-- Ped metadata (add when .ymt is exported alongside the .ydr)
-- data_file 'PED_METADATA_FILE' 'stream/rj_vicecityrick.ymt'

client_scripts {
    'client.lua',
}
