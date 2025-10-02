# Getting Started

This guide will help you set up and run the Weekly Scheduler application locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+**: [Download here](https://nodejs.org/)
- **PostgreSQL 12+**: [Download here](https://www.postgresql.org/download/)
- **Git**: [Download here](https://git-scm.com/)

Optional but recommended:
- **Docker & Docker Compose**: [Download here](https://www.docker.com/) (for containerized setup)

## Installation Options

### Option 1: Automated Setup (Recommended)

#### Windows
```cmd
git clone <your-repo-url>
cd scheduler-app
setup.bat
```

#### macOS/Linux
```bash
git clone <your-repo-url>
cd scheduler-app
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

#### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd scheduler-app
```

#### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` with your database credentials:
```env
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://username:password@localhost:5432/scheduler_db
```

#### 3. Setup Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
```

The frontend `.env` should contain:
```env
VITE_API_URL=http://localhost:3001
```

### Option 3: Docker Setup (Easiest)

If you have Docker installed:

```bash
git clone <your-repo-url>
cd scheduler-app
docker-compose up
```

This will start:
- PostgreSQL database on port 5432
- Backend API on port 3001
- Frontend app on port 3000

## Database Setup

### Create Database (Manual Setup Only)

If you're using manual setup, create a PostgreSQL database:

```sql
-- Connect to PostgreSQL as superuser
CREATE DATABASE scheduler_db;
CREATE USER scheduler_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE scheduler_db TO scheduler_user;
```

### Run Migrations

```bash
cd backend
npm run migrate
```

## Running the Application

### Development Mode

#### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:3001

#### Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:3000

### Production Build

#### Backend
```bash
cd backend
npm run build
npm start
```

#### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Verification

1. **Backend Health Check**
   ```bash
   curl http://localhost:3001/health
   ```
   Should return: `{"status":"OK","timestamp":"..."}`

2. **Frontend Access**
   Open http://localhost:3000 in your browser

3. **API Test**
   ```bash
   curl "http://localhost:3001/api/schedules?start_date=2025-09-01&end_date=2025-09-07"
   ```

## Usage Guide

### Creating Your First Schedule

1. Open the app at http://localhost:3000
2. Click the "+" button on any day
3. Set your start and end times
4. Choose whether to make it recurring
5. Click "Create"

### Managing Schedules

- **Edit**: Click the edit icon on any schedule slot
- **Delete**: Click the delete icon and confirm
- **Navigate**: Use arrow buttons to move between weeks

### Understanding Recurring vs One-time

- **Recurring**: Repeats every week on the same day
- **One-time**: Only appears on the selected date
- **Exceptions**: Editing/deleting a recurring slot affects only that specific date

## Troubleshooting

### Common Issues

#### "Cannot connect to database"
- Ensure PostgreSQL is running
- Check your DATABASE_URL in `backend/.env`
- Verify database exists and user has permissions

#### "CORS Error" 
- Ensure backend is running on port 3001
- Check VITE_API_URL in `frontend/.env`

#### "Port already in use"
- Stop any existing processes on ports 3000/3001
- Or change ports in the respective configurations

#### "Module not found" errors
- Run `npm install` in both backend and frontend directories
- Clear node_modules and reinstall if needed

### Debug Mode

Set environment variables for more verbose logging:

```bash
# Backend
NODE_ENV=development
DEBUG=*

# Frontend  
VITE_DEBUG=true
```

## Development Workflow

### Making Changes

1. **Backend Changes**: 
   - Edit files in `backend/src/`
   - Server automatically restarts (nodemon)

2. **Frontend Changes**:
   - Edit files in `frontend/src/`
   - Browser automatically refreshes (Vite HMR)

### Database Changes

1. Create new migration:
   ```bash
   cd backend
   npx knex migrate:make migration_name
   ```

2. Edit the migration file in `src/migrations/`

3. Run migration:
   ```bash
   npm run migrate
   ```

### Testing

#### Backend Tests
```bash
cd backend
npm test
```

#### Frontend Tests  
```bash
cd frontend
npm test
```

## Performance Tips

- Use PostgreSQL indexes for better query performance
- Enable query caching for frequently accessed data
- Use connection pooling in production
- Optimize bundle size with code splitting

## Security Notes

- Never commit `.env` files
- Use strong database passwords
- Configure CORS properly for production
- Validate all user inputs
- Use HTTPS in production

## Next Steps

- Deploy to [Render](https://render.com) (backend) and [Vercel](https://vercel.com) (frontend)
- Set up monitoring and logging
- Configure CI/CD pipelines
- Add automated testing

## Support

If you encounter issues:

1. Check this troubleshooting guide
2. Review application logs
3. Check the GitHub issues
4. Create a new issue with detailed error information