-- RJ Banking — ATM Interactions
-- ATM locations in GTA V (world positions)
local ATMLocations = {
    { coords = vector3(149.5, -1042.2, 29.3),  heading = 340.0 },
    { coords = vector3(-1393.7, -584.0, 30.1), heading = 305.0 },
    { coords = vector3(308.8, -711.0, 29.3),   heading = 160.0 },
}

CreateThread(function()
    while true do
        Wait(0)
        local playerCoords = GetEntityCoords(PlayerPedId())
        local isNearATM = false
        for _, atm in ipairs(ATMLocations) do
            if #(playerCoords - atm.coords) < 1.5 then
                isNearATM = true
                DrawText3D(atm.coords.x, atm.coords.y, atm.coords.z + 0.5, '[E] Use ATM')
                if IsControlJustReleased(0, 38) then -- E key
                    OpenBankMenu()
                end
                break
            end
        end
        if not isNearATM then Wait(500) end
    end
end)

function DrawText3D(x, y, z, text)
    local onScreen, _x, _y = World3dToScreen2d(x, y, z)
    if onScreen then
        SetTextScale(0.35, 0.35)
        SetTextFont(4)
        SetTextProportional(1)
        SetTextColour(255, 255, 255, 215)
        SetTextEntry("STRING")
        SetTextCentre(true)
        AddTextComponentString(text)
        DrawText(_x, _y)
    end
end
