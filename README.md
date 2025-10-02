# Weekly Scheduler# Scheduler App - Complete Setup Guide# Weekly Scheduler App



A simple scheduler app for managing recurring weekly time slots. Built with React and Node.js.



## FeaturesA full-stack scheduler application with recurring weekly slots built with React, TypeScript, Tailwind CSS, Node.js, Express, and PostgreSQL.A full-stack application for managing recurring weekly schedule slots with exception handling.



- Create weekly recurring schedules

- Maximum 2 time slots per day

- Navigate between weeks## 📋 Features## 🚀 Live Demo

- Time conflict validation

- Clean, minimal interface



## Tech Stack- ✅ Create recurring weekly schedule slots- **Frontend**: [Deployed on Vercel](https://your-scheduler-app.vercel.app)



**Frontend:** React, TypeScript, Tailwind CSS  - ✅ Maximum 2 slots per day- **Backend API**: [Deployed on Render](https://your-scheduler-api.onrender.com)

**Backend:** Node.js, Express, TypeScript  

**Database:** SQLite- ✅ Simple and clean UI matching the mockup



## Getting Started- ✅ Time conflict validation## 📋 Features



### Prerequisites- ✅ Infinite scroll for future weeks

- Node.js 18+

- npm- ✅ RESTful API### Core Functionality



### Installation- ✅ Full TypeScript support- ✅ Create recurring weekly schedule slots



1. Clone the repository- ✅ Responsive design with Tailwind CSS- ✅ Maximum 2 slots per day

```bash

git clone https://github.com/RidhamAnand/Take-Home-Assignment-Scheduler-with-Recurring-Slots.git- ✅ Edit individual occurrences (creates exceptions)

cd Take-Home-Assignment-Scheduler-with-Recurring-Slots

```## 🚀 Quick Start- ✅ Delete individual occurrences (creates exceptions)



2. Setup backend- ✅ Time conflict validation

```bash

cd backend### Prerequisites- ✅ Weekly calendar view with infinite scroll

npm install

node init-db.js  # Creates SQLite database- ✅ Responsive design for mobile and desktop

npm run dev      # Starts on port 3001

```- Node.js 18+ installed



3. Setup frontend (in new terminal)- PostgreSQL database (local or cloud)### Technical Features

```bash

cd frontend- ✅ RESTful API with proper error handling

npm install

npm run dev      # Starts on port 3000### Backend Setup- ✅ PostgreSQL database with proper schema design

```

- ✅ Optimistic UI updates

4. Open http://localhost:3000

1. Navigate to backend directory:- ✅ Form validation and error handling

## Usage

```bash- ✅ Clean separation of recurring patterns and exceptions

**Creating a schedule:**

1. Click "New Schedule"cd backend

2. Pick a date and time

3. Check "Repeat Weekly" for recurring slots```## 🏗️ Architecture

4. Click "Create Schedule"



**Deleting:**

- Click delete on any schedule2. Install dependencies:### Backend (Node.js + TypeScript + PostgreSQL)

- Deleting a recurring schedule removes all instances

```bash```

## Project Structure

npm installbackend/

```

backend/```├── src/

  ├── src/

  │   ├── routes/         # API endpoints│   ├── routes/           # API routes

  │   ├── services/       # Business logic

  │   └── database.ts     # Database config3. Create `.env` file:│   ├── services/         # Business logic

  └── scheduler.db        # SQLite database

```bash│   ├── migrations/       # Database migrations

frontend/

  ├── src/cp .env.example .env│   ├── types.ts          # TypeScript interfaces

  │   ├── App.tsx         # Main component

  │   ├── api.ts          # API calls```│   ├── validation.ts     # Request validation schemas

  │   └── types.ts        # TypeScript types

  └── package.json│   ├── database.ts       # Database connection

```

4. Update `.env` with your database credentials:│   └── index.ts          # Application entry point

## API Endpoints

```├── knexfile.ts          # Database configuration

**GET** `/api/schedules?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD`  

Get schedules for date rangeNODE_ENV=development└── package.json



**POST** `/api/schedules`  PORT=3001```

Create new schedule

```jsonDATABASE_URL=postgresql://username:password@localhost:5432/scheduler_db

{

  "date": "2025-10-02",```### Frontend (React + TypeScript + Tailwind CSS)

  "start_time": "09:00",

  "end_time": "10:00",```

  "is_recurring": true

}5. Run database migrations:frontend/

```

```bash├── src/

**DELETE** `/api/schedules/:id`  

Delete schedulenpm run migrate│   ├── components/       # React components



## Database Schema```│   ├── types.ts          # TypeScript interfaces



```sql│   ├── api.ts            # API service layer

schedules (

  id              INTEGER PRIMARY KEY6. Start the development server:│   ├── utils.ts          # Utility functions

  date            DATE

  start_time      TEXT```bash│   ├── App.tsx           # Main app component

  end_time        TEXT

  is_recurring    BOOLEANnpm run dev│   └── main.tsx          # React entry point

  day_of_week     INTEGER

  created_at      TIMESTAMP```├── tailwind.config.js    # Tailwind configuration

)

```└── package.json



## NotesBackend will run on `http://localhost:3001````



- Recurring schedules are stored once and rendered dynamically on the frontend

- SQLite was chosen for simplicity (no Docker needed)

- Max 2 slots per day is validated both client and server side### Frontend Setup## 🗄️ Database Schema




1. Navigate to frontend directory:### recurring_schedules

```bash- `id` (UUID) - Primary key

cd frontend- `day_of_week` (INTEGER) - 0=Sunday, 1=Monday, etc.

```- `start_time` (TIME) - Start time in HH:MM format

- `end_time` (TIME) - End time in HH:MM format

2. Install dependencies:- `created_at`, `updated_at` (TIMESTAMP)

```bash

npm install### schedule_exceptions

```- `id` (UUID) - Primary key

- `recurring_schedule_id` (UUID) - Foreign key to recurring_schedules

3. Create `.env` file:- `exception_date` (DATE) - Specific date for exception

```bash- `exception_type` (ENUM) - 'modified' or 'deleted'

cp .env.example .env- `start_time`, `end_time` (TIME) - Modified times (null for deleted)

```- `created_at` (TIMESTAMP)



4. Update `.env`:### one_time_schedules

```- `id` (UUID) - Primary key

VITE_API_URL=http://localhost:3001- `schedule_date` (DATE) - Date for one-time schedule

```- `start_time`, `end_time` (TIME) - Time slot

- `created_at`, `updated_at` (TIMESTAMP)

5. Start the development server:

```bash## 🚀 Quick Start

npm run dev

```### Prerequisites

- Node.js 18+

Frontend will run on `http://localhost:3000`- PostgreSQL 12+

- npm or yarn

## 📦 Database Schema

### Backend Setup

### schedules table```bash

```sqlcd backend

CREATE TABLE schedules (npm install

  id SERIAL PRIMARY KEY,cp .env.example .env

  date DATE NOT NULL,# Edit .env with your database credentials

  start_time VARCHAR NOT NULL,npm run migrate

  end_time VARCHAR NOT NULL,npm run dev

  is_recurring BOOLEAN DEFAULT TRUE,```

  day_of_week INTEGER,

  created_at TIMESTAMP DEFAULT NOW(),### Frontend Setup

  updated_at TIMESTAMP DEFAULT NOW()```bash

);cd frontend

```npm install

cp .env.example .env

## 🌐 API Endpoints# Edit .env with your API URL

npm run dev

### GET /api/schedules```

Get schedules for a date range

## 📱 Usage

**Query Parameters:**

- `start_date`: Start date (YYYY-MM-DD)### Creating Schedules

- `end_date`: End date (YYYY-MM-DD)1. Click the "+" button on any day or click "Add first slot"

2. Set start and end times

**Response:**3. Choose whether to make it recurring (repeats weekly)

```json4. Click "Create"

{

  "success": true,### Editing Schedules

  "data": [1. Click the edit icon on any time slot

    {2. Modify the start or end time

      "id": 1,3. Click save

      "date": "2025-09-02",4. For recurring slots, this creates an exception for that specific date

      "start_time": "09:00",

      "end_time": "11:00",### Deleting Schedules

      "is_recurring": true,1. Click the delete icon on any time slot

      "day_of_week": 2,2. Confirm deletion

      "created_at": "2025-09-30T10:00:00Z",3. For recurring slots, this creates a deletion exception for that specific date

      "updated_at": "2025-09-30T10:00:00Z"

    }## 🔄 API Endpoints

  ]

}### GET /api/schedules

```Get schedules for a date range

```

### POST /api/schedulesQuery: ?start_date=2025-09-01&end_date=2025-09-07

Create a new scheduleResponse: { success: true, data: { "2025-09-01": [slots], ... } }

```

**Request Body:**

```json### POST /api/schedules

{Create a new schedule

  "date": "2025-09-02",```json

  "start_time": "09:00",{

  "end_time": "11:00",  "date": "2025-09-01",

  "is_recurring": true  "start_time": "09:00",

}  "end_time": "11:00",

```  "is_recurring": true

}

### PUT /api/schedules/:id```

Update a schedule

### PUT /api/schedules/:id

**Request Body:**Update a schedule (creates exception for recurring)

```json```

{Query: ?date=2025-09-01

  "start_time": "10:00",Body: { "start_time": "10:00", "end_time": "12:00" }

  "end_time": "12:00"```

}

```### DELETE /api/schedules/:id

Delete a schedule (creates exception for recurring)

### DELETE /api/schedules/:id```

Delete a scheduleQuery: ?date=2025-09-01

```

## 🚢 Deployment

## 🏭 Deployment

### Backend Deployment (Render)

### Backend (Render)

1. Create a new PostgreSQL database on Render1. Create new Web Service on Render

2. Create a new Web Service on Render2. Connect GitHub repository

3. Connect your GitHub repository3. Set build command: `npm install && npm run build`

4. Set environment variables:4. Set start command: `npm start`

   - `DATABASE_URL`: Your PostgreSQL connection string (automatically provided)5. Add PostgreSQL database

   - `NODE_ENV`: production6. Set environment variable `DATABASE_URL`

5. Build command: `npm install && npm run build && npm run migrate`

6. Start command: `npm start`### Frontend (Vercel)

1. Connect GitHub repository to Vercel

### Frontend Deployment (Vercel)2. Set build command: `npm run build`

3. Set output directory: `dist`

1. Install Vercel CLI:4. Set environment variable `VITE_API_URL`

```bash

npm i -g vercel## 🧪 Testing

```

### Backend Testing

2. Deploy from frontend directory:```bash

```bashcd backend

cd frontendnpm test

vercel```

```

### Frontend Testing

3. Set environment variable in Vercel dashboard:```bash

   - `VITE_API_URL`: Your backend URL from Rendercd frontend

npm test

## 📁 Project Structure```



```## 🔧 Environment Variables

scheduler-app/

├── backend/### Backend (.env)

│   ├── src/```

│   │   ├── migrations/          # Database migrationsNODE_ENV=development

│   │   ├── routes/              # API routesPORT=3001

│   │   ├── services/            # Business logicDATABASE_URL=postgresql://username:password@localhost:5432/scheduler_db

│   │   ├── database.ts          # Database connection```

│   │   ├── index.ts             # Express app entry

│   │   ├── types.ts             # TypeScript types### Frontend (.env)

│   │   └── validation.ts        # Request validation```

│   ├── package.jsonVITE_API_URL=http://localhost:3001

│   └── tsconfig.json```

│

└── frontend/## 📈 Performance Considerations

    ├── src/

    │   ├── App.tsx              # Main component- **Database Indexing**: Indexes on `day_of_week`, `exception_date`, and `schedule_date`

    │   ├── api.ts               # API client- **Query Optimization**: Efficient queries for weekly data retrieval

    │   ├── types.ts             # TypeScript types- **Optimistic Updates**: UI updates immediately, rolls back on error

    │   ├── utils.ts             # Utility functions- **Connection Pooling**: PostgreSQL connection pooling for better performance

    │   ├── main.tsx             # React entry point- **Caching**: Browser caching for static assets

    │   └── index.css            # Tailwind CSS

    ├── package.json## 🛡️ Security

    ├── tailwind.config.js

    └── vite.config.ts- **Input Validation**: Zod schema validation on all inputs

```- **SQL Injection Prevention**: Parameterized queries with Knex

- **CORS Configuration**: Proper CORS setup for production

## 🧪 Testing the Application- **Helmet**: Security headers for Express app

- **Environment Variables**: Sensitive data in environment variables

1. Start both backend and frontend

2. Open `http://localhost:3000`## 🎨 UI/UX Features

3. Try creating a schedule slot:

   - Click "Add Schedule" or "+ Add Slot" on any day- **Responsive Design**: Works on mobile, tablet, and desktop

   - Select a date and time- **Today Highlighting**: Current date is highlighted

   - Check "Recurring weekly" for recurring slots- **Loading States**: Loading indicators for better UX

   - Click "Add Schedule"- **Error Handling**: User-friendly error messages

4. The slot should appear on the selected day- **Confirmation Dialogs**: Prevent accidental deletions

5. If recurring, navigate to next week to see it repeated- **Optimistic Updates**: Immediate UI feedback

6. Try adding a second slot to the same day (maximum 2 allowed)- **Accessibility**: Proper ARIA labels and semantic HTML

7. Delete a slot by clicking the "Delete" button

## 🚧 Future Enhancements

## 📝 Development Scripts

- [ ] Drag and drop scheduling

### Backend- [ ] Multiple time zones support

- `npm run dev` - Start development server with hot reload- [ ] Calendar export (iCal)

- `npm run build` - Build for production- [ ] Email notifications

- `npm start` - Start production server- [ ] Team scheduling

- `npm run migrate` - Run database migrations- [ ] Advanced recurring patterns (bi-weekly, monthly)

- [ ] Bulk operations

### Frontend- [ ] Schedule templates

- `npm run dev` - Start development server- [ ] Analytics and reports

- `npm run build` - Build for production

- `npm run preview` - Preview production build## 🤝 Contributing



## 🐛 Troubleshooting1. Fork the repository

2. Create a feature branch

### Database Connection Issues3. Make your changes

- Verify PostgreSQL is running4. Add tests

- Check DATABASE_URL in .env file5. Submit a pull request

- Ensure database exists and user has proper permissions

## 📄 License

### Migration Errors

- Delete the knex_migrations table and run migrations againThis project is licensed under the MIT License - see the LICENSE file for details.

- Ensure PostgreSQL user has CREATE TABLE permissions

## 👥 Team

### Frontend API Errors

- Verify backend is running on correct portBuilt by [Your Name] as a take-home assignment demonstrating full-stack development skills with React, Node.js, TypeScript, and PostgreSQL.
- Check VITE_API_URL in frontend .env
- Open browser console for detailed error messages
- Verify CORS is enabled in backend (already configured)

## 📸 Screenshots

The app matches the provided mockup with:
- Weekly calendar view
- Day selection
- Time slot input (HH:MM format)
- Recurring checkbox
- Save button
- Clean, minimal design

## 🔐 Security Notes

- All API inputs are validated using Zod
- SQL injection prevention through Knex query builder
- CORS configured for specific origins
- Environment variables for sensitive data

## 📄 License

MIT

## 👨‍💻 Author

Created for the Take Home Assignment

---

**Live Demo:** [Add your deployed frontend URL]

**API Endpoint:** [Add your deployed backend URL]

**GitHub Repository:** [Add your GitHub repository URL]
