-- RJ Jobs — Server Main
local ESX = exports['es_extended']:getSharedObject()

-- Sync job definitions to DB on start
CreateThread(function()
    Wait(2000)
    if not JobConfig.SyncJobsOnStart then return end
    for jobName, jobData in pairs(RJJobs) do
        local exists = MySQL.scalar.await('SELECT COUNT(*) FROM jobs WHERE name = ?', { jobName })
        if exists == 0 then
            MySQL.insert.await('INSERT INTO jobs (name, label) VALUES (?, ?)', { jobName, jobData.label })
            for gradeIndex, grade in ipairs(jobData.grades) do
                MySQL.insert.await(
                    'INSERT INTO job_grades (job_name, grade, name, label, salary, skin_male, skin_female) VALUES (?, ?, ?, ?, ?, ?, ?)',
                    { jobName, gradeIndex - 1, grade.name, grade.label, grade.salary, '{}', '{}' }
                )
            end
            print(('[RJ-JOBS] Synced: %s'):format(jobName))
        end
    end
    print('[RJ-JOBS] Job sync complete.')
end)

-- Payday system
if JobConfig.EnablePayday then
    CreateThread(function()
        while true do
            Wait(RJConfig.PaydayInterval * 60 * 1000)
            for _, playerId in ipairs(ESX.GetPlayers()) do
                local xPlayer = ESX.GetPlayerFromId(playerId)
                if xPlayer then
                    local salary = xPlayer.getJob().grade_salary or 0
                    if salary > 0 then
                        xPlayer.addAccountMoney('bank', salary)
                        TriggerClientEvent('rj-core:client:notify', playerId, {
                            message = ('Payday! +$%d for %s'):format(salary, xPlayer.getJob().label),
                            type = 'success'
                        })
                    end
                end
            end
        end
    end)
end

RegisterCommand('rjsetjob', function(source, args)
    local xPlayer = ESX.GetPlayerFromId(source)
    if not xPlayer or xPlayer.getGroup() ~= 'admin' then return end
    local jobName, grade = args[2], tonumber(args[3]) or 0
    if not jobName or not RJJobs[jobName] or not RJJobs[jobName].grades[grade + 1] then
        print(('[RJ-JOBS] rjsetjob: unknown job or grade "%s" %s'):format(tostring(jobName), grade))
        return
    end
    local xTarget = ESX.GetPlayerFromId(tonumber(args[1]))
    if xTarget then
        xTarget.setJob(jobName, grade)
        TriggerClientEvent('rj-core:client:notify', tonumber(args[1]), {
            message = ('Job set: %s grade %d'):format(jobName, grade), type = 'info'
        })
    end
end, true)
