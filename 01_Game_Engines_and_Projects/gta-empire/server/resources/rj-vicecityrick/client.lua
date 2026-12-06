-- client.lua — Vice City Rick ped model loader
-- RJ Business Solutions | rjbusinesssolutions.org

local PED_MODEL = "rj_vicecityrick"

-- Registers and applies the ped model on the local player.
-- Call this command in-game to wear the Vice City Rick skin.
RegisterCommand("vicecityrick", function()
    local model = GetHashKey(PED_MODEL)

    -- Request model stream
    RequestModel(model)
    local timeout = 0
    while not HasModelLoaded(model) and timeout < 100 do
        Wait(100)
        timeout = timeout + 1
    end

    if not HasModelLoaded(model) then
        TriggerEvent("chat:addMessage", {
            color = { 255, 80, 80 },
            args  = { "^1[rj-vicecityrick]", "Model failed to load — make sure stream/ contains rj_vicecityrick.ydr" },
        })
        return
    end

    SetPlayerModel(PlayerId(), model)
    SetModelAsNoLongerNeeded(model)

    TriggerEvent("chat:addMessage", {
        color = { 0, 255, 200 },
        args  = { "^2[rj-vicecityrick]", "Vice City Rick activated 🎨" },
    })
end, false)
