-- RJ Core — Shared Utilities

function RJFormatMoney(amount)
    if type(amount) ~= 'number' then return '$0.00' end
    local formatted = string.format("%.2f", math.abs(amount))
    local integer, decimal = formatted:match("(%d+)%.(%d+)")
    local result = ""
    local count = 0
    for i = #integer, 1, -1 do
        count = count + 1
        result = integer:sub(i, i) .. result
        if count % 3 == 0 and i > 1 then result = "," .. result end
    end
    local sign = amount < 0 and "-" or ""
    return sign .. "$" .. result .. "." .. decimal
end

function RJClamp(value, min, max)
    return math.max(min, math.min(max, value))
end

function RJJsonEncode(data)
    local ok, result = pcall(json.encode, data)
    if ok then return result end
    return '{}'
end

function RJJsonDecode(str)
    if type(str) ~= 'string' or str == '' then return {} end
    local ok, result = pcall(json.decode, str)
    if ok then return result end
    return {}
end
