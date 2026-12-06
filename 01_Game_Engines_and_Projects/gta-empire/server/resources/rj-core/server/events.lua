-- RJ Core — Server Events
local ESX = exports['es_extended']:getSharedObject()

function RJNotify(playerId, message, notifType, duration)
    notifType = notifType or 'info'
    duration = duration or RJConfig.NotificationDuration
    TriggerClientEvent('rj-core:client:notify', playerId, {
        message = message, type = notifType, duration = duration
    })
end

function RJBroadcast(message, notifType)
    TriggerClientEvent('rj-core:client:notify', -1, {
        message = message, type = notifType or 'info',
        duration = RJConfig.NotificationDuration
    })
end

RegisterCommand('rjplayers', function(source, args)
    local xPlayer = ESX.GetPlayerFromId(source)
    if not xPlayer or xPlayer.getGroup() ~= 'admin' then return end
    local players = ESX.GetPlayers()
    print(('[RJ-CORE] Online: %d players'):format(#players))
    for _, pid in ipairs(players) do
        local p = ESX.GetPlayerFromId(pid)
        if p then print(('  [%d] %s'):format(pid, p.getName())) end
    end
end, true)
