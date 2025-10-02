# 🚀 Simple Scheduler App - Start Script (No Docker!)

Write-Host "🗓️  Starting Scheduler App..." -ForegroundColor Green
Write-Host ""

# Check if backend database exists
$dbPath = "backend\scheduler.db"
if (!(Test-Path $dbPath)) {
    Write-Host "📦 Database not found. Creating..." -ForegroundColor Yellow
    Set-Location backend
    node init-db.js
    Set-Location ..
    Write-Host "✅ Database created!" -ForegroundColor Green
} else {
    Write-Host "✅ Database found!" -ForegroundColor Green
}

Write-Host ""
Write-Host "🎯 Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'backend'; Write-Host '🔧 Backend Server' -ForegroundColor Cyan; npm run dev"

Write-Host ""
Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Yellow
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'frontend'; Write-Host '🎨 Frontend Server' -ForegroundColor Cyan; npm run dev"

Write-Host ""
Write-Host "✅ All services started!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🔌 Backend:  http://localhost:3001" -ForegroundColor Cyan
Write-Host "🗄️  Database: backend\scheduler.db" -ForegroundColor Cyan
Write-Host ""
Write-Host "⏱️  Waiting for servers to start..." -ForegroundColor Yellow
Write-Host "    This may take 10-15 seconds..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop" -ForegroundColor DarkGray
