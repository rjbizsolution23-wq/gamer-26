-- RJ Banking — Server Main
local ESX = exports['es_extended']:getSharedObject()

RegisterNetEvent('rj-banking:server:transfer', function(targetId, amount)
    local source = source
    targetId = tonumber(targetId)
    if not targetId or targetId == source then
        TriggerClientEvent('rj-core:client:notify', source, { message = 'Invalid recipient.', type = 'error' })
        return
    end
    local xPlayer = ESX.GetPlayerFromId(source)
    local xTarget = ESX.GetPlayerFromId(targetId)
    if not xPlayer or not xTarget then
        TriggerClientEvent('rj-core:client:notify', source, { message = 'Player not found.', type = 'error' })
        return
    end
    amount = math.floor(tonumber(amount) or 0)
    if amount <= 0 or amount > BankConfig.MaxTransferAmount then
        TriggerClientEvent('rj-core:client:notify', source, { message = 'Invalid amount.', type = 'error' })
        return
    end
    if xPlayer.getAccount('bank').money < amount then
        TriggerClientEvent('rj-core:client:notify', source, { message = 'Insufficient balance.', type = 'error' })
        return
    end
    local fee = math.floor(amount * BankConfig.TransactionFee)
    local received = amount - fee
    xPlayer.removeAccountMoney('bank', amount)
    xTarget.addAccountMoney('bank', received)
    TriggerClientEvent('rj-core:client:notify', source, { message = ('Transferred $%d (fee $%d)'):format(received, fee), type = 'success' })
    TriggerClientEvent('rj-core:client:notify', targetId, { message = ('Received $%d from %s'):format(received, xPlayer.getName()), type = 'success' })
    if BankConfig.EnableLogs then
        MySQL.insert('INSERT INTO rj_transactions (sender,receiver,amount,fee,type) VALUES (?,?,?,?,?)',
            { xPlayer.identifier, xTarget.identifier, amount, fee, 'transfer' })
    end
end)

RegisterNetEvent('rj-banking:server:deposit', function(amount)
    local xPlayer = ESX.GetPlayerFromId(source)
    if not xPlayer then return end
    amount = math.floor(tonumber(amount) or 0)
    if amount <= 0 or xPlayer.getMoney() < amount then
        TriggerClientEvent('rj-core:client:notify', source, { message = 'Not enough cash.', type = 'error' })
        return
    end
    xPlayer.removeMoney(amount)
    xPlayer.addAccountMoney('bank', amount)
    TriggerClientEvent('rj-core:client:notify', source, { message = ('Deposited $%d to bank.'):format(amount), type = 'success' })
end)

RegisterNetEvent('rj-banking:server:withdraw', function(amount)
    local xPlayer = ESX.GetPlayerFromId(source)
    if not xPlayer then return end
    amount = math.floor(tonumber(amount) or 0)
    if amount <= 0 or amount > BankConfig.ATMWithdrawLimit then
        TriggerClientEvent('rj-core:client:notify', source, { message = ('Max ATM withdrawal: $%d'):format(BankConfig.ATMWithdrawLimit), type = 'error' })
        return
    end
    if xPlayer.getAccount('bank').money < amount then
        TriggerClientEvent('rj-core:client:notify', source, { message = 'Insufficient bank balance.', type = 'error' })
        return
    end
    xPlayer.removeAccountMoney('bank', amount)
    xPlayer.addMoney(amount)
    TriggerClientEvent('rj-core:client:notify', source, { message = ('Withdrew $%d from bank.'):format(amount), type = 'success' })
end)
