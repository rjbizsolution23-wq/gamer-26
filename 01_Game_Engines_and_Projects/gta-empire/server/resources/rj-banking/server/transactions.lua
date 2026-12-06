-- RJ Banking — Transaction History
local ESX = exports['es_extended']:getSharedObject()

RegisterNetEvent('rj-banking:server:getHistory', function(limit)
    local xPlayer = ESX.GetPlayerFromId(source)
    if not xPlayer then return end
    limit = math.min(tonumber(limit) or 20, 50)
    local result = MySQL.query.await(
        'SELECT * FROM rj_transactions WHERE sender=? OR receiver=? ORDER BY created_at DESC LIMIT ?',
        { xPlayer.identifier, xPlayer.identifier, limit }
    )
    TriggerClientEvent('rj-banking:client:showHistory', source, result or {})
end)
