-- RJ Banking — Client Main
local ESX = exports['es_extended']:getSharedObject()

-- Open bank menu (called from interaction zone)
function OpenBankMenu()
    local xPlayer = ESX.GetPlayerData()
    SendNUIMessage({
        type = 'bank:open',
        data = {
            cash = xPlayer.money,
            bank = xPlayer.accounts[1] and xPlayer.accounts[1].money or 0
        }
    })
    SetNuiFocus(true, true)
end

RegisterNUICallback('bank:deposit', function(data, cb)
    TriggerServerEvent('rj-banking:server:deposit', tonumber(data.amount))
    cb('ok')
end)

RegisterNUICallback('bank:withdraw', function(data, cb)
    TriggerServerEvent('rj-banking:server:withdraw', tonumber(data.amount))
    cb('ok')
end)

RegisterNUICallback('bank:transfer', function(data, cb)
    TriggerServerEvent('rj-banking:server:transfer', tonumber(data.targetId), tonumber(data.amount))
    cb('ok')
end)

RegisterNUICallback('bank:close', function(data, cb)
    SetNuiFocus(false, false)
    cb('ok')
end)
