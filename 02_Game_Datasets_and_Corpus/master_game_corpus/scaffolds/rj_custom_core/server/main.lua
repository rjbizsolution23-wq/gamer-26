-- RJ Business Solutions FiveM Server Logic
AddEventHandler('onResourceStart', function(resourceName)
    if (GetCurrentResourceName() ~= resourceName) then return end
    print("[RJ Core] " .. resourceName .. " has been started successfully.")
end)
