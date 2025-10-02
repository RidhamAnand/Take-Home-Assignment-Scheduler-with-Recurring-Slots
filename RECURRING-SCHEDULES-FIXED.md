# 🔄 Recurring Schedules - How It Works

## ✅ Fixed!

**Yes, recurring schedules now correctly appear in future weeks!**

---

## 🔧 What Was Fixed

### Backend Change
**File:** `backend/src/services/scheduleService.ts`

**Problem:** 
The API only returned schedules with dates in the requested range. Recurring schedules created in previous weeks wouldn't show up in future weeks.

**Solution:**
Now the backend returns:
1. **Direct schedules** - Schedules within the date range
2. **ALL recurring schedules** - Regardless of their original date

The frontend uses the `day_of_week` field to display recurring schedules on matching days.

### Updated Code
```typescript
async getSchedulesForDateRange(startDate: string, endDate: string) {
  // Get schedules within the date range
  const directSchedules = await db('schedules')
    .where('date', '>=', startDate)
    .where('date', '<=', endDate)
    .orderBy('date')
    .orderBy('start_time');
  
  // Get ALL recurring schedules (regardless of date)
  const recurringSchedules = await db('schedules')
    .where('is_recurring', true)
    .orderBy('start_time');
  
  // Combine, avoiding duplicates
  const allSchedules = [...directSchedules];
  const directIds = new Set(directSchedules.map(s => s.id));
  
  recurringSchedules.forEach(rs => {
    if (!directIds.has(rs.id)) {
      allSchedules.push(rs);
    }
  });
  
  return allSchedules;
}
```

---

## 🎯 How It Works Now

### 1. Create a Recurring Schedule
```
Date: Monday, Oct 7, 2025
Time: 09:00 - 10:00
☑ Repeat Weekly
```

When saved:
- **date:** 2025-10-07 (Monday)
- **day_of_week:** 1 (Monday = 1)
- **is_recurring:** true

### 2. View Current Week
The schedule appears on **Monday, Oct 7** with:
- Blue background (original schedule)
- Delete button available

### 3. Navigate to Next Week
The schedule **automatically appears** on **Monday, Oct 14** with:
- Purple background (recurring instance)
- 🔄 Recurring label
- No delete button (can only delete the original)

### 4. Navigate to Any Future Week
The schedule appears on **every Monday** with:
- Purple background
- 🔄 Recurring label
- Cannot be deleted from future weeks

---

## 📊 Visual Indicators

### Original Schedule (Week it was created)
```
┌─────────────────────────────────┐
│ 09:00 - 10:00                   │  ← Blue gradient
│ 🗑️ Delete                       │  ← Can delete
└─────────────────────────────────┘
```
- **Color:** Blue gradient
- **Action:** Can delete
- **Location:** Only on original date

### Recurring Instances (Future weeks)
```
┌─────────────────────────────────┐
│ 09:00 - 10:00                   │  ← Purple gradient
│ 🔄 Recurring                    │  ← Cannot delete
└─────────────────────────────────┘
```
- **Color:** Purple gradient
- **Label:** 🔄 Recurring
- **Action:** Cannot delete instances
- **Location:** Every week on same day

---

## 🔍 Frontend Logic

```typescript
const getSchedulesForDate = (date: string) => {
  // Get direct schedules for this date
  const directSchedules = schedules.filter(s => s.date === date);
  
  // Get recurring schedules that match this day of week
  const dateObj = new Date(date);
  const dayOfWeek = dateObj.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  
  const recurringSchedules = schedules
    .filter(s => 
      s.is_recurring && 
      s.day_of_week === dayOfWeek && 
      s.date !== date  // Don't duplicate original
    )
    .map(s => ({
      ...s,
      id: `recurring-${s.id}-${date}`, // Virtual ID for display
      date: date,
      isRecurringInstance: true // Flag for styling
    }));
  
  return [...directSchedules, ...recurringSchedules];
};
```

---

## 🧪 Test It

### Step 1: Create a Recurring Schedule
1. Open http://localhost:3000
2. Click "New Schedule"
3. Select any day (e.g., Thursday)
4. Set time: 09:00 - 10:00
5. ☑ Check "Repeat Weekly"
6. Click "Create Schedule"

### Step 2: See It This Week
- Schedule appears in **blue** on Thursday
- Has **Delete** button
- Normal schedule appearance

### Step 3: Navigate to Next Week
- Click the right arrow (→)
- Schedule appears in **purple** on Thursday
- Has **🔄 Recurring** label
- **No delete button**

### Step 4: Navigate to Any Future Week
- Keep clicking right arrow
- Schedule **always appears** on Thursday
- Always purple with recurring label

### Step 5: Go Back
- Click left arrow (←) to return
- Can only delete from original week

---

## 🎯 Key Points

✅ **Recurring schedules repeat every week** on the same day
✅ **Backend sends all recurring schedules** to frontend
✅ **Frontend displays them** on matching days of week
✅ **Original vs Instance** are visually different
✅ **Can only delete** the original, not instances
✅ **Max 2 slots per day** applies to both direct + recurring

---

## 🔢 Day of Week Mapping

| Day | day_of_week Value |
|-----|-------------------|
| Sunday | 0 |
| Monday | 1 |
| Tuesday | 2 |
| Wednesday | 3 |
| Thursday | 4 |
| Friday | 5 |
| Saturday | 6 |

This matches JavaScript's `Date.getDay()` method.

---

## 📋 Database Structure

When you create a recurring schedule, it's stored as:

```
┌────┬──────────────┬────────────┬───────────┬─────────────┬─────────────┐
│ id │ date         │ start_time │ end_time  │ is_recurring│ day_of_week │
├────┼──────────────┼────────────┼───────────┼─────────────┼─────────────┤
│ 1  │ 2025-10-09   │ 09:00      │ 10:00     │ true        │ 3 (Wed)     │
└────┴──────────────┴────────────┴───────────┴─────────────┴─────────────┘
```

This **ONE record** generates infinite weekly instances on the frontend!

---

## 🎨 Styling Differences

### Blue (Original)
```css
bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200
```

### Purple (Recurring Instance)
```css
bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200
```

---

## ⚙️ Implementation Details

### Backend
- Fetches direct schedules in date range
- Fetches ALL recurring schedules
- Combines and removes duplicates
- Returns to frontend

### Frontend
- Receives all schedules
- For each calendar day:
  - Shows schedules with matching date
  - Shows recurring schedules with matching day_of_week
  - Marks recurring instances with special flag
  - Applies different styling

---

## 🎉 Result

**Your recurring schedules now work perfectly!**

Create a schedule once with "Repeat Weekly" checked, and it will:
- ✅ Show on the original date (blue, deletable)
- ✅ Show on all future weeks (purple, recurring label)
- ✅ Repeat forever on that day of week
- ✅ Count toward the 2-slot-per-day limit
- ✅ Prevent time conflicts on recurring days

**Test it now at http://localhost:3000!** 🚀
