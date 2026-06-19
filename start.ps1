# NayePankh Foundation - Startup Script
# Run this script to start both backend and frontend simultaneously

$NODE_PATH = "d:\NayePankh\node-portable\node-v20.12.2-win-x64"
$env:PATH = "$NODE_PATH;" + $env:PATH

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "    NayePankh Foundation Website" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting Backend Server (Port 5000)..." -ForegroundColor Yellow
Write-Host "Starting Frontend Client (Port 5173)..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Backend API:  http://localhost:5000" -ForegroundColor Green
Write-Host "Frontend App: http://localhost:5173" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop all services." -ForegroundColor Gray
Write-Host ""

$serverJob = Start-Job -ScriptBlock {
    $env:PATH = "d:\NayePankh\node-portable\node-v20.12.2-win-x64;" + $env:PATH
    Set-Location d:\NayePankh\server
    node index.js
}

$clientJob = Start-Job -ScriptBlock {
    $env:PATH = "d:\NayePankh\node-portable\node-v20.12.2-win-x64;" + $env:PATH
    Set-Location d:\NayePankh\client
    npx vite
}

# Stream output from both jobs
while ($true) {
    Receive-Job -Job $serverJob | ForEach-Object { Write-Host "[SERVER] $_" -ForegroundColor Blue }
    Receive-Job -Job $clientJob | ForEach-Object { Write-Host "[CLIENT] $_" -ForegroundColor Magenta }
    Start-Sleep -Milliseconds 500
}
