# Scheduler Backend API

A Node.js + TypeScript + PostgreSQL backend for managing recurring weekly schedule slots.

## Features

- Create recurring weekly schedule slots
- Handle exceptions (modifications/deletions) to recurring patterns
- Maximum 2 slots per day
- Time conflict validation
- RESTful API endpoints

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Run database migrations:
```bash
npm run migrate
```

4. Start development server:
```bash
npm run dev
```

## API Endpoints

### GET /api/schedules
Get schedules for a date range.

Query parameters:
- `start_date`: Start date (YYYY-MM-DD)
- `end_date`: End date (YYYY-MM-DD)

Response:
```json
{
  "success": true,
  "data": {
    "2025-09-01": [
      {
        "id": "uuid",
        "date": "2025-09-01",
        "start_time": "09:00",
        "end_time": "11:00",
        "is_recurring": true,
        "recurring_schedule_id": "uuid"
      }
    ]
  }
}
```

### POST /api/schedules
Create a new schedule slot.

Request body:
```json
{
  "date": "2025-09-01",
  "start_time": "09:00",
  "end_time": "11:00",
  "is_recurring": true
}
```

### PUT /api/schedules/:id
Update a schedule slot (creates exception for recurring schedules).

Query parameters:
- `date`: The specific date to modify (YYYY-MM-DD)

Request body:
```json
{
  "start_time": "10:00",
  "end_time": "12:00"
}
```

### DELETE /api/schedules/:id
Delete a schedule slot (creates exception for recurring schedules).

Query parameters:
- `date`: The specific date to delete (YYYY-MM-DD)

## Database Schema

### recurring_schedules
- `id` (UUID, primary key)
- `day_of_week` (integer, 0=Sunday, 1=Monday, etc.)
- `start_time` (time)
- `end_time` (time)
- `created_at`, `updated_at` (timestamps)

### schedule_exceptions
- `id` (UUID, primary key)
- `recurring_schedule_id` (UUID, foreign key)
- `exception_date` (date)
- `exception_type` (enum: 'modified', 'deleted')
- `start_time`, `end_time` (time, nullable for deleted exceptions)
- `created_at` (timestamp)

### one_time_schedules
- `id` (UUID, primary key)
- `schedule_date` (date)
- `start_time`, `end_time` (time)
- `created_at`, `updated_at` (timestamps)

## Deployment

The app is configured for deployment on Render with PostgreSQL.

1. Set up a PostgreSQL database on Render
2. Set the `DATABASE_URL` environment variable
3. Deploy the application
4. Run migrations in production