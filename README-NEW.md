# 🗓️ Scheduler App - Recurring Weekly Slots

A full-stack scheduler application with recurring weekly slots. Simple, clean, and **no Docker required**!

Built with React, TypeScript, Tailwind CSS, Node.js, Express, and SQLite.

## ✨ Features

- ✅ Create recurring weekly schedule slots
- ✅ Maximum 2 slots per day
- ✅ Clean UI matching the mockup
- ✅ Time conflict validation
- ✅ Week navigation (Previous/Next)
- ✅ Delete schedules
- ✅ Full TypeScript support
- ✅ **SQLite database** (no external database needed!)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- That's it! No Docker, no PostgreSQL setup needed.

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd scheduler-app
```

2. **Setup Backend**
```bash
cd backend
npm install
node init-db.js          # Creates SQLite database
npm run dev              # Start backend on port 3001
```

3. **Setup Frontend** (in a new terminal)
```bash
cd frontend
npm install
npm run dev              # Start frontend on port 3000
```

4. **Open your browser**
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## 📁 Project Structure

```
scheduler-app/
├── backend/              # Express API + SQLite
│   ├── src/
│   │   ├── routes/      # API endpoints
│   │   ├── services/    # Business logic
│   │   ├── migrations/  # Database migrations
│   │   ├── index.ts     # Express app
│   │   └── database.ts  # SQLite connection
│   ├── scheduler.db     # SQLite database (auto-created)
│   ├── init-db.js       # Database setup script
│   └── package.json
│
└── frontend/            # React + Vite app
    ├── src/
    │   ├── App.tsx      # Main component
    │   ├── api.ts       # API client
    │   ├── types.ts     # TypeScript types
    │   └── utils.ts     # Helper functions
    └── package.json
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/schedules?start_date=...&end_date=...` | Get schedules for date range |
| POST | `/api/schedules` | Create new schedule |
| PUT | `/api/schedules/:id` | Update schedule |
| DELETE | `/api/schedules/:id` | Delete schedule |

### Example Requests

**Get Schedules**
```bash
GET /api/schedules?start_date=2025-09-28&end_date=2025-10-04
```

**Create Schedule**
```json
POST /api/schedules
{
  "date": "2025-10-02",
  "start_time": "09:00",
  "end_time": "11:00",
  "is_recurring": true
}
```

## 🗄️ Database

Uses **SQLite** - a lightweight, serverless database that requires zero configuration.

### Schema
```sql
CREATE TABLE schedules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  is_recurring INTEGER DEFAULT 1,
  day_of_week INTEGER,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

Database file: `backend/scheduler.db` (automatically created)

## 🎯 How It Works

### Recurring Schedules
1. User creates a schedule on Monday at 9:00 AM
2. Checks "Recurring weekly"
3. System saves it with `is_recurring=true` and `day_of_week=1`
4. Frontend displays it on all Mondays in the calendar

### One-Time Schedules
1. User creates a schedule on a specific date
2. Unchecks "Recurring weekly"
3. System saves it with `is_recurring=false`
4. Only shows on that specific date

### Maximum 2 Slots
- Backend validates max 2 slots per day
- Frontend shows validation error if limit reached
- Time conflict validation prevents overlapping slots

## 🧪 Testing

1. Start both servers (backend + frontend)
2. Open http://localhost:3000
3. Create a schedule:
   - Click "Add Schedule"
   - Select date and time
   - Check "Recurring weekly"
   - Submit
4. Navigate to next week → recurring schedule appears
5. Try adding 2 slots to same day (should work)
6. Try adding 3rd slot → validation error

## 📝 Development Scripts

### Backend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm start          # Run production server
node init-db.js    # Initialize database
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 🚢 Deployment

### Backend (Render)
1. Create Web Service on Render
2. Connect GitHub repository
3. Root directory: `backend`
4. Build command: `npm install && npm run build`
5. Start command: `npm start`
6. No environment variables needed!

### Frontend (Vercel)
1. Import repository to Vercel
2. Root directory: `frontend`
3. Framework: Vite
4. Build command: `npm run build`
5. Output: `dist`
6. Environment variable:
   - `VITE_API_URL`: Your Render backend URL

## 🔧 Configuration

### Backend (.env)
```
NODE_ENV=development
PORT=3001
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001
```

## 🐛 Troubleshooting

### Backend won't start
- Check if port 3001 is available
- Run `node init-db.js` to create database
- Check terminal for error messages

### Frontend API errors
- Verify backend is running on port 3001
- Check `VITE_API_URL` in frontend/.env
- Open browser console for errors

### Database issues
- Delete `scheduler.db` file
- Run `node init-db.js` again
- Restart backend server

## 🎨 UI Features

- **Clean Design**: Matches provided mockup
- **Weekly View**: Sunday to Saturday
- **Date Display**: Shows month/day for each date
- **Add Slots**: Click "+ Add Slot" on any day
- **Modal Form**: Time pickers with validation
- **Recurring Toggle**: Checkbox for weekly repetition
- **Delete Button**: Remove schedules easily
- **Week Navigation**: Previous/Next week buttons
- **Responsive**: Works on mobile and desktop

## 🔐 Security

- ✅ Input validation with Zod
- ✅ SQL injection prevention (Knex query builder)
- ✅ CORS configuration
- ✅ Error handling
- ✅ Environment variables

## 📄 License

MIT

## 👨‍💻 Author

Created for Take Home Assignment

---

**Live Demo**: [Your deployed frontend URL]  
**API Endpoint**: [Your deployed backend URL]  
**GitHub**: [Your repository URL]

---

## 🎉 Why SQLite?

- ✅ **No setup required** - Works out of the box
- ✅ **No Docker needed** - One less thing to install
- ✅ **Fast** - Perfect for development and small apps
- ✅ **Portable** - Single file database
- ✅ **Production ready** - Can handle thousands of requests
- ✅ **Easy deployment** - Just upload the .db file

Perfect for this project! Can always switch to PostgreSQL later if needed.
