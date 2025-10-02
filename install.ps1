# Scheduler App - Installation Script
# This script installs all dependencies for backend and frontend

Write-Host "📦 Installing Scheduler App Dependencies..." -ForegroundColor Green
Write-Host ""

Write-Host "🔧 Installing Backend Dependencies..." -ForegroundColor Yellow
Set-Location backend
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "❌ Backend installation failed" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🎨 Installing Frontend Dependencies..." -ForegroundColor Yellow
Set-Location ..\frontend
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "❌ Frontend installation failed" -ForegroundColor Red
    exit 1
}

Set-Location ..

Write-Host ""
Write-Host "✅ Installation Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Set up your database (PostgreSQL)" -ForegroundColor Yellow
Write-Host "2. Update .env files in backend and frontend directories" -ForegroundColor Yellow
Write-Host "3. Run './start.ps1' to start the application" -ForegroundColor Yellow
Write-Host ""
