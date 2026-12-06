-- RJ Jobs — Client Main
local ESX = exports['es_extended']:getSharedObject()

AddEventHandler('esx:playerLoaded', function(xPlayer)
    if RJConfig.Debug then
        print(('[RJ-JOBS] Current job: %s / %s'):format(xPlayer.job.name, xPlayer.job.label))
    end
end)

AddEventHandler('esx:setJob', function(job)
    TriggerEvent('rj-jobs:client:jobChanged', job)
    if RJConfig.Debug then
        print(('[RJ-JOBS] Job changed to: %s'):format(job.label))
    end
end)
