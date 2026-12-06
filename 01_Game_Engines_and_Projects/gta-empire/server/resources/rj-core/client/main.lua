-- RJ Core — Client Main
local ESX = exports['es_extended']:getSharedObject()
local PlayerData = {}
local IsLoaded = false

AddEventHandler('esx:playerLoaded', function(xPlayer)
    PlayerData = xPlayer
    IsLoaded = true
end)

AddEventHandler('esx:setJob', function(job)
    PlayerData.job = job
end)

exports('GetPlayerData', function() return PlayerData end)
exports('IsPlayerLoaded', function() return IsLoaded end)
