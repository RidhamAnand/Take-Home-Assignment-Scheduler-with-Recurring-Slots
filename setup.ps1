# Development Setup Script for Windows PowerShell
# Run this script from the scheduler-app root directory

Write-Host "🚀 Setting up Scheduler App Development Environment..." -ForegroundColor Green

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js v18 or higher." -ForegroundColor Red
    exit 1
}

# Install Backend Dependencies
Write-Host "`n📦 Installing backend dependencies..." -ForegroundColor Yellow
Push-Location backend
try {
    npm install
    Write-Host "✅ Backend dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install backend dependencies" -ForegroundColor Red
    Pop-Location
    exit 1
}
Pop-Location

# Install Frontend Dependencies
Write-Host "`n📦 Installing frontend dependencies..." -ForegroundColor Yellow
Push-Location frontend
try {
    npm install
    Write-Host "✅ Frontend dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
    Pop-Location
    exit 1
}
Pop-Location

# Build both projects to verify setup
Write-Host "`n🔨 Building projects to verify setup..." -ForegroundColor Yellow

# Build Backend
Push-Location backend
try {
    npm run build
    Write-Host "✅ Backend builds successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Backend build failed" -ForegroundColor Red
    Pop-Location
    exit 1
}
Pop-Location

# Build Frontend
Push-Location frontend
try {
    npm run build
    Write-Host "✅ Frontend builds successfully" -ForegroundColor Green
} catch {
    Write-Host "❌ Frontend build failed" -ForegroundColor Red
    Pop-Location
    exit 1
}
Pop-Location

Write-Host "`n🎉 Setup completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Set up your PostgreSQL database" -ForegroundColor White
Write-Host "2. Update backend/.env with your database credentials" -ForegroundColor White
Write-Host "3. Run migrations: cd backend && npm run migrate" -ForegroundColor White
Write-Host "4. Start backend: cd backend && npm run dev" -ForegroundColor White
Write-Host "5. Start frontend: cd frontend && npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "🌐 Access your app at:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Backend:  http://localhost:3001" -ForegroundColor White