-- RJ Business Solutions FiveM Client Logic
RegisterNetEvent('rj_core:client:init', function()
    print("[RJ Core] Client initialized.")
end)

-- Example tick loop with native entity validation
Citizen.CreateThread(function()
    while true do
        Citizen.Wait(1000)
        local playerPed = PlayerPedId()
        if DoesEntityExist(playerPed) then
            local coords = GetEntityCoords(playerPed)
            -- Logic here
        end
    end
end)
