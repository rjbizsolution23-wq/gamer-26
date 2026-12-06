# GTA Empire — Deploy Resources to FiveM Server
# Usage: .\scripts\deploy-resources.ps1 -ServerPath "C:\FXServer"

param(
    [string]$ServerPath = "C:\FXServer",
    [switch]$Restart = $false
)

$ResourcesPath = "$ServerPath\resources"
$SourcePath = ".\server\resources"

Write-Host "Deploying RJ resources to: $ResourcesPath" -ForegroundColor Cyan

# Copy each rj-* resource
$resources = Get-ChildItem -Path $SourcePath -Directory -Filter "rj-*"
foreach ($resource in $resources) {
    $dest = "$ResourcesPath\$($resource.Name)"
    if (Test-Path $dest) {
        Remove-Item $dest -Recurse -Force
    }
    Copy-Item $resource.FullName $dest -Recurse
    Write-Host "✅ Deployed: $($resource.Name)" -ForegroundColor Green
}

if ($Restart) {
    Write-Host "Restarting server..." -ForegroundColor Yellow
    # txAdmin API restart (set TXADMIN_TOKEN env var)
    $token = $env:TXADMIN_TOKEN
    if ($token) {
        Invoke-RestMethod -Uri "http://localhost:40120/api/server/restart" `
            -Method POST `
            -Headers @{ Authorization = "Bearer $token" }
        Write-Host "✅ Server restart requested" -ForegroundColor Green
    } else {
        Write-Host "Set TXADMIN_TOKEN env var to enable auto-restart" -ForegroundColor Yellow
    }
}

Write-Host "Deploy complete." -ForegroundColor Cyan
