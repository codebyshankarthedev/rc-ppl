$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$distPath = Join-Path $projectRoot 'dist'
$zipPath = Join-Path $projectRoot 'dist-godaddy.zip'

if (-not (Test-Path -LiteralPath $distPath)) {
    throw "Build output not found at $distPath"
}

if (Test-Path -LiteralPath $zipPath) {
    Remove-Item -LiteralPath $zipPath -Force
}

Compress-Archive -Path (Join-Path $distPath '*') -DestinationPath $zipPath
Write-Host "GoDaddy package created at $zipPath"
