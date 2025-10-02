# API Documentation

## Base URL
- Development: `http://localhost:3001`
- Production: `https://your-scheduler-api.onrender.com`

## Authentication
No authentication required for this demo application.

## Response Format

All API responses follow this format:

```json
{
  "success": boolean,
  "data": any,      // Present on successful requests
  "error": string,  // Present on failed requests
  "message": string // Present on some responses
}
```

## Endpoints

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-09-30T12:00:00.000Z"
}
```

### GET /api/schedules

Retrieve schedules for a date range.

**Query Parameters:**
- `start_date` (required): Start date in YYYY-MM-DD format
- `end_date` (required): End date in YYYY-MM-DD format

**Example Request:**
```
GET /api/schedules?start_date=2025-09-01&end_date=2025-09-07
```

**Response:**
```json
{
  "success": true,
  "data": {
    "2025-09-01": [
      {
        "id": "123e4567-e89b-12d3-a456-426614174000",
        "date": "2025-09-01",
        "start_time": "09:00",
        "end_time": "10:00",
        "is_recurring": true,
        "recurring_schedule_id": "123e4567-e89b-12d3-a456-426614174000"
      }
    ],
    "2025-09-02": [],
    "2025-09-03": [
      {
        "id": "987fcdeb-51a2-43d1-9f12-345678901234",
        "date": "2025-09-03",
        "start_time": "14:00",
        "end_time": "15:00",
        "is_recurring": false
      }
    ]
  }
}
```

### POST /api/schedules

Create a new schedule slot.

**Request Body:**
```json
{
  "date": "2025-09-01",
  "start_time": "09:00",
  "end_time": "10:00",
  "is_recurring": true
}
```

**Validation Rules:**
- `date`: Must be in YYYY-MM-DD format
- `start_time`: Must be in HH:MM format
- `end_time`: Must be in HH:MM format and after start_time
- `is_recurring`: Boolean, defaults to true
- Maximum 2 slots per date
- No time conflicts allowed

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "date": "2025-09-01",
    "start_time": "09:00",
    "end_time": "10:00",
    "is_recurring": true,
    "recurring_schedule_id": "123e4567-e89b-12d3-a456-426614174000"
  }
}
```

**Error Examples:**
```json
{
  "success": false,
  "error": "Maximum 2 slots allowed per day"
}
```

```json
{
  "success": false,
  "error": "Time slot conflicts with existing schedule"
}
```

### PUT /api/schedules/:id

Update an existing schedule slot. For recurring schedules, this creates an exception for the specific date.

**URL Parameters:**
- `id`: Schedule ID

**Query Parameters:**
- `date` (required): The specific date to modify in YYYY-MM-DD format

**Request Body:**
```json
{
  "start_time": "10:00",
  "end_time": "11:00"
}
```

**Example Request:**
```
PUT /api/schedules/123e4567-e89b-12d3-a456-426614174000?date=2025-09-01
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "date": "2025-09-01",
    "start_time": "10:00",
    "end_time": "11:00",
    "is_recurring": true,
    "recurring_schedule_id": "123e4567-e89b-12d3-a456-426614174000"
  }
}
```

### DELETE /api/schedules/:id

Delete a schedule slot. For recurring schedules, this creates a deletion exception for the specific date.

**URL Parameters:**
- `id`: Schedule ID

**Query Parameters:**
- `date` (required): The specific date to delete in YYYY-MM-DD format

**Example Request:**
```
DELETE /api/schedules/123e4567-e89b-12d3-a456-426614174000?date=2025-09-01
```

**Response:**
```json
{
  "success": true,
  "message": "Schedule deleted successfully"
}
```

## Error Handling

### HTTP Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `500`: Internal Server Error

### Common Error Responses

**Validation Error:**
```json
{
  "success": false,
  "error": "End time must be after start time"
}
```

**Not Found:**
```json
{
  "success": false,
  "error": "Route not found"
}
```

**Server Error:**
```json
{
  "success": false,
  "error": "Something went wrong!"
}
```

## Data Models

### ScheduleSlot
```typescript
interface ScheduleSlot {
  id: string;                    // UUID
  date: string;                  // YYYY-MM-DD
  start_time: string;            // HH:MM
  end_time: string;              // HH:MM
  is_recurring: boolean;         // Whether this is a recurring schedule
  recurring_schedule_id?: string; // Present for recurring schedules
}
```

### CreateScheduleRequest
```typescript
interface CreateScheduleRequest {
  date: string;          // YYYY-MM-DD
  start_time: string;    // HH:MM
  end_time: string;      // HH:MM
  is_recurring: boolean; // Default: true
}
```

### UpdateScheduleRequest
```typescript
interface UpdateScheduleRequest {
  start_time: string; // HH:MM
  end_time: string;   // HH:MM
}
```

## Rate Limiting
No rate limiting implemented in this demo version.

## CORS
CORS is configured to allow requests from:
- Development: `http://localhost:3000`, `http://localhost:5173`
- Production: Your frontend domain

## Example Usage

### JavaScript/TypeScript
```javascript
// Get schedules for current week
const response = await fetch(
  'http://localhost:3001/api/schedules?start_date=2025-09-01&end_date=2025-09-07'
);
const { success, data } = await response.json();

// Create new schedule
const newSchedule = await fetch('http://localhost:3001/api/schedules', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    date: '2025-09-01',
    start_time: '09:00',
    end_time: '10:00',
    is_recurring: true
  })
});
```

### cURL
```bash
# Get schedules
curl "http://localhost:3001/api/schedules?start_date=2025-09-01&end_date=2025-09-07"

# Create schedule
curl -X POST http://localhost:3001/api/schedules \
  -H "Content-Type: application/json" \
  -d '{"date":"2025-09-01","start_time":"09:00","end_time":"10:00","is_recurring":true}'

# Update schedule
curl -X PUT "http://localhost:3001/api/schedules/123e4567-e89b-12d3-a456-426614174000?date=2025-09-01" \
  -H "Content-Type: application/json" \
  -d '{"start_time":"10:00","end_time":"11:00"}'

# Delete schedule
curl -X DELETE "http://localhost:3001/api/schedules/123e4567-e89b-12d3-a456-426614174000?date=2025-09-01"
```