# Scheduler App - Startup Script
# This script helps you start the database, backend, and frontend

Write-Host "🚀 Starting Scheduler App..." -ForegroundColor Green
Write-Host ""

# Check if Docker is running
Write-Host "📦 Checking Docker..." -ForegroundColor Yellow
$dockerRunning = docker info 2>$null
if (!$dockerRunning) {
    Write-Host "⚠️  Docker is not running. Please start Docker Desktop first." -ForegroundColor Red
    Write-Host "   Or skip this step if you have PostgreSQL running locally." -ForegroundColor Yellow
    $response = Read-Host "Do you want to continue without Docker? (y/n)"
    if ($response -ne "y") {
        exit 1
    }
} else {
    Write-Host "✅ Docker is running" -ForegroundColor Green
    Write-Host ""
    Write-Host "🐘 Starting PostgreSQL database..." -ForegroundColor Yellow
    docker-compose up -d
    Write-Host "✅ Database started" -ForegroundColor Green
    Write-Host "   Waiting for database to be ready..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
}

Write-Host ""
Write-Host "📝 Running database migrations..." -ForegroundColor Yellow
Set-Location backend
npm run migrate
Set-Location ..
Write-Host "✅ Migrations completed" -ForegroundColor Green

Write-Host ""
Write-Host "🎯 Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'backend'; npm run dev"

Write-Host ""
Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'frontend'; npm run dev"

Write-Host ""
Write-Host "✅ All services started!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🔌 Backend:  http://localhost:3001" -ForegroundColor Cyan
Write-Host "🐘 Database: postgresql://postgres:password@localhost:5432/scheduler_db" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the services" -ForegroundColor Yellow
