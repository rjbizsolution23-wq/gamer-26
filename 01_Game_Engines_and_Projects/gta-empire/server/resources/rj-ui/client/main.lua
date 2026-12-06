-- RJ UI — Client Main
local ESX = exports['es_extended']:getSharedObject()

function RJSetNUIFocus(state)
    SetNuiFocus(state, state)
end

function RJSendNUI(msgType, data)
    SendNUIMessage({ type = msgType, data = data })
end

-- HUD update loop
CreateThread(function()
    while true do
        Wait(5000)
        local xPlayer = ESX.GetPlayerData()
        if xPlayer and xPlayer.job then
            RJSendNUI('hud:update', {
                job  = xPlayer.job.label,
                cash = xPlayer.money,
                bank = xPlayer.accounts and xPlayer.accounts[1] and xPlayer.accounts[1].money or 0
            })
        end
    end
end)
