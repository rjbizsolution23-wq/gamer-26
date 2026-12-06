# GTA Empire — Clone Reference Repos
# Run this once to get the framework reference codebases
# These are READ-ONLY references — do not modify directly

$refs = @(
    @{ Url = "https://github.com/esx-framework/esx_core";           Dir = "refs\esx-core" },
    @{ Url = "https://github.com/qbcore-framework/qb-core";         Dir = "refs\qb-core" },
    @{ Url = "https://github.com/citizenfx/cfx-server-data";        Dir = "refs\cfx-server-data" },
    @{ Url = "https://github.com/overextended/oxmysql";             Dir = "refs\oxmysql" },
    @{ Url = "https://github.com/overextended/ox_lib";              Dir = "refs\ox_lib" }
)

foreach ($repo in $refs) {
    if (Test-Path $repo.Dir) {
        Write-Host "Already exists: $($repo.Dir)" -ForegroundColor Yellow
    } else {
        Write-Host "Cloning: $($repo.Url)" -ForegroundColor Cyan
        git clone $repo.Url $repo.Dir --depth 1
        Write-Host "✅ $($repo.Dir)" -ForegroundColor Green
    }
}

Write-Host "Reference repos ready." -ForegroundColor Cyan
