-- Client script to transform player character into mp_m_rick_jefferson
RegisterCommand('spawnme', function()
    local model = GetHashKey('mp_m_rick_jefferson')
    RequestModel(model)
    while not HasModelLoaded(model) do
        Wait(100)
    end
    SetPlayerModel(PlayerId(), model)
    SetModelAsNoLongerNeeded(model)
    TriggerEvent('chat:addMessage', {
        color = { 14, 165, 233 },
        multiline = true,
        args = { "[RJ Engine]", "Successfully spawned custom photorealistic avatar: mp_m_rick_jefferson" }
    })
end, false)
