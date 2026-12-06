-- RJ Core — Client Notifications
RegisterNetEvent('rj-core:client:notify', function(data)
    local message = data.message or ''
    local notifType = data.type or 'info'
    local duration = data.duration or 5000

    SendNUIMessage({
        type = 'notification',
        data = { message = message, notifType = notifType, duration = duration }
    })

    if RJConfig.Debug then
        print(('[RJ-CORE] NOTIFY [%s]: %s'):format(notifType, message))
    end
end)
