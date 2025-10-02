#!/bin/bash

# Development setup script for the scheduler app

echo "🚀 Setting up Weekly Scheduler development environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup backend
echo "📦 Setting up backend..."
cd backend

if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Please update backend/.env with your database credentials"
fi

npm install
echo "✅ Backend dependencies installed"

# Setup frontend
echo "📦 Setting up frontend..."
cd ../frontend

if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Frontend environment file created"
fi

npm install
echo "✅ Frontend dependencies installed"

cd ..

echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your PostgreSQL credentials"
echo "2. Run database migrations: cd backend && npm run migrate"
echo "3. Start backend: cd backend && npm run dev"
echo "4. Start frontend: cd frontend && npm run dev"
echo ""
echo "The app will be available at:"
echo "- Frontend: http://localhost:3000"
echo "- Backend API: http://localhost:3001"