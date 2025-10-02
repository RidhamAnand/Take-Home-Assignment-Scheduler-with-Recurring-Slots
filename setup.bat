@echo off
echo 🚀 Setting up Weekly Scheduler development environment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Setup backend
echo 📦 Setting up backend...
cd backend

if not exist .env (
    copy .env.example .env
    echo ⚠️  Please update backend\.env with your database credentials
)

call npm install
echo ✅ Backend dependencies installed

REM Setup frontend
echo 📦 Setting up frontend...
cd ..\frontend

if not exist .env (
    copy .env.example .env
    echo ✅ Frontend environment file created
)

call npm install
echo ✅ Frontend dependencies installed

cd ..

echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Update backend\.env with your PostgreSQL credentials
echo 2. Run database migrations: cd backend ^&^& npm run migrate
echo 3. Start backend: cd backend ^&^& npm run dev
echo 4. Start frontend: cd frontend ^&^& npm run dev
echo.
echo The app will be available at:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:3001

pause