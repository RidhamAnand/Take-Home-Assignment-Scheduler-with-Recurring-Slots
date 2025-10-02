# Weekly Scheduler Frontend

A React + TypeScript + Tailwind CSS frontend for managing recurring weekly schedule slots.

## Features

- **Weekly Calendar View**: Display schedules in an intuitive weekly grid layout
- **Infinite Scroll**: Navigate between weeks to view past and future schedules
- **Recurring Slots**: Create slots that automatically repeat weekly
- **Exception Handling**: Modify or delete individual occurrences of recurring slots
- **Real-time Updates**: Optimistic UI updates with error handling
- **Responsive Design**: Works on desktop and mobile devices
- **Maximum 2 Slots**: Each day can have up to 2 time slots
- **Time Conflict Detection**: Prevents overlapping time slots

## UI Components

### WeeklyScheduler
- Main container component
- Handles week navigation and data fetching
- Manages global state for schedules

### DaySchedule
- Individual day view within the weekly grid
- Shows slots for a specific date
- Handles "Add Slot" functionality
- Highlights today's date

### ScheduleSlotCard
- Individual time slot display and editing
- Inline editing with time validation
- Delete functionality with confirmation
- Shows recurring status

### CreateScheduleModal
- Modal for creating new schedule slots
- Time validation and conflict checking
- Option to make slots recurring
- Form validation and error handling

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your API URL
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## API Integration

The frontend communicates with the backend API using the following endpoints:

- `GET /api/schedules?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD` - Get schedules for date range
- `POST /api/schedules` - Create new schedule
- `PUT /api/schedules/:id?date=YYYY-MM-DD` - Update schedule (creates exception for recurring)
- `DELETE /api/schedules/:id?date=YYYY-MM-DD` - Delete schedule (creates exception for recurring)

## Time Handling

- All times are stored and transmitted in 24-hour format (HH:MM)
- Display format shows 12-hour format with AM/PM
- Time input supports both formats
- Automatic validation prevents invalid time ranges

## State Management

The app uses React's built-in state management:
- `useState` for component-level state
- `useEffect` for side effects and data fetching
- `useCallback` for performance optimization
- Optimistic updates for better user experience

## Error Handling

- Network errors are caught and displayed to users
- Failed operations trigger data refresh to maintain consistency
- Form validation prevents invalid submissions
- Confirmation dialogs for destructive actions

## Deployment

The app is configured for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

Environment variables needed:
- `VITE_API_URL`: Your backend API URL