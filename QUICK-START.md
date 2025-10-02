# 📋 Quick Reference

## Project Overview
Full-stack scheduler with recurring weekly slots
- **Frontend:** React + TypeScript + Tailwind CSS
- **Backend:** Node.js + TypeScript + Express
- **Database:** PostgreSQL with Knex

## Directory Structure
```
scheduler-app/
├── backend/          → API server
├── frontend/         → React app
├── README.md         → Full documentation
├── SUMMARY.md        → Project summary
├── DEPLOYMENT.md     → Deployment guide
└── docker-compose.yml→ Local database
```

## Quick Commands

### First Time Setup
```powershell
.\install.ps1         # Install all dependencies
docker-compose up -d  # Start PostgreSQL
cd backend
npm run migrate       # Create database tables
```

### Development
```powershell
.\start.ps1           # Start everything
```

Or manually:
```powershell
# Terminal 1 - Database
docker-compose up

# Terminal 2 - Backend
cd backend
npm run dev          # http://localhost:3001

# Terminal 3 - Frontend
cd frontend
npm run dev          # http://localhost:3000
```

### Building
```powershell
cd backend
npm run build        # Compile TypeScript

cd frontend
npm run build        # Build for production
```

## API Endpoints

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| GET | `/api/schedules?start_date=...&end_date=...` | - | Get schedules |
| POST | `/api/schedules` | `{date, start_time, end_time, is_recurring}` | Create |
| PUT | `/api/schedules/:id` | `{start_time, end_time}` | Update |
| DELETE | `/api/schedules/:id` | - | Delete |

## Database Schema
```sql
schedules
├── id              SERIAL PRIMARY KEY
├── date            DATE NOT NULL
├── start_time      VARCHAR NOT NULL
├── end_time        VARCHAR NOT NULL
├── is_recurring    BOOLEAN DEFAULT TRUE
├── day_of_week     INTEGER
├── created_at      TIMESTAMP
└── updated_at      TIMESTAMP
```

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://postgres:password@localhost:5432/scheduler_db
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001
```

## Deployment URLs

### Render (Backend)
1. Build: `npm install && npm run build && npm run migrate`
2. Start: `npm start`
3. Env: `DATABASE_URL`, `NODE_ENV=production`

### Vercel (Frontend)
1. Framework: Vite
2. Build: `npm run build`
3. Output: `dist`
4. Env: `VITE_API_URL=https://your-backend.onrender.com`

## File Locations

### Backend Key Files
- `src/index.ts` - Express app
- `src/routes/schedules.ts` - API routes
- `src/services/scheduleService.ts` - Business logic
- `src/migrations/001_create_schedule_tables.ts` - DB schema

### Frontend Key Files
- `src/App.tsx` - Main component
- `src/api.ts` - API client
- `src/types.ts` - TypeScript interfaces
- `src/utils.ts` - Helper functions

## Common Issues

### Port Already in Use
```powershell
# Find process using port
netstat -ano | findstr :3001

# Kill process
taskkill /PID <PID> /F
```

### Database Connection Error
- Check PostgreSQL is running
- Verify DATABASE_URL
- Check firewall settings

### CORS Error
- Verify backend CORS settings
- Check VITE_API_URL matches backend URL
- Ensure backend is running

## Testing Locally
1. Start database, backend, frontend
2. Open http://localhost:3000
3. Create a schedule
4. Check "Recurring weekly"
5. Navigate to next week → should show same slot
6. Try adding 2 slots to same day
7. Try adding 3rd slot → should fail

## Production Checklist
- [ ] Both builds pass
- [ ] Database migrations run
- [ ] Environment variables set
- [ ] Backend deployed
- [ ] Frontend deployed  
- [ ] API accessible
- [ ] Frontend connects to API
- [ ] Test all features
- [ ] No console errors

---

**Need Help?**
- README.md - Full documentation
- SUMMARY.md - Project overview
- DEPLOYMENT.md - Deployment guide
