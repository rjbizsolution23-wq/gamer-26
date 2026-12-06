-- RJ Core — Server Main
local ESX = exports['es_extended']:getSharedObject()
local ActivePlayers = {}

AddEventHandler('esx:playerLoaded', function(playerId, xPlayer)
    ActivePlayers[playerId] = xPlayer
    if RJConfig.Debug then
        print(('[RJ-CORE] Player loaded: %d | %s'):format(playerId, xPlayer.identifier))
    end
end)

AddEventHandler('esx:playerDropped', function(playerId, reason)
    ActivePlayers[playerId] = nil
end)

function RJGetPlayer(source)
    return ActivePlayers[source] or ESX.GetPlayerFromId(source)
end

RegisterNetEvent('rj-core:server:ping', function()
    TriggerClientEvent('rj-core:client:pong', source, {
        uptime = GetGameTimer(),
        players = #ESX.GetPlayers(),
        version = '1.0.0'
    })
end)
