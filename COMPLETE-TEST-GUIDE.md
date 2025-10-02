# ✅ Complete Test Guide - Recurring Schedules

## 🎯 What Should Work

1. ✅ **Create recurring schedule** → Appears in ALL future weeks
2. ✅ **Delete recurring schedule** → Removes from ALL weeks (past and future)

---

## 🧪 Step-by-Step Test

### Test 1: Create Recurring Schedule

#### Step 1: Open the App
```
http://localhost:3000
```

#### Step 2: Create a Recurring Schedule
1. Click **"+ New Schedule"** button
2. Fill in the form:
   - **Date:** Select tomorrow (e.g., Thursday, Oct 3)
   - **Start Time:** 09:00
   - **End Time:** 10:00
   - ☑ **Check "Repeat Weekly"** (IMPORTANT!)
3. Click **"Create Schedule"**

#### Step 3: Verify Current Week
✅ You should see:
```
Thursday
   03
  Oct
┌─────────────────────┐
│ 09:00 - 10:00       │  ← Blue gradient
│          🗑️ Delete  │
└─────────────────────┘
```
- **Blue background** (original schedule)
- **Delete button** visible

#### Step 4: Navigate to Next Week
1. Click the **right arrow (→)** to go to next week
2. Look at Thursday (Oct 10)

✅ You should see:
```
Thursday
   10
  Oct
┌─────────────────────┐
│ 09:00 - 10:00       │  ← Purple gradient
│ 🔄 Recurring 🗑️ Del │
└─────────────────────┘
```
- **Purple background** (recurring instance)
- **🔄 Recurring label**
- **Delete button** visible

#### Step 5: Keep Navigating Forward
1. Click → again (Oct 17)
2. Click → again (Oct 24)
3. Click → again (Oct 31)

✅ **Every Thursday should show the schedule** with:
- Purple background
- 🔄 Recurring label
- Delete button

---

### Test 2: Delete Recurring Schedule (From Original Week)

#### Step 1: Go Back to Original Week
Click **left arrow (←)** until you're back to Oct 3

#### Step 2: Delete from Original Week
1. Find the schedule on Thursday, Oct 3 (blue)
2. Click **"Delete"**

✅ You should see confirmation:
```
⚠️ "This is a recurring schedule. Deleting it will 
   remove all weekly instances. Are you sure?"
```

#### Step 3: Confirm Deletion
Click **"OK"**

✅ You should see success message:
```
✅ "Recurring schedule and all instances deleted successfully!"
```

#### Step 4: Verify It's Gone
1. Look at Thursday - schedule is gone ✅
2. Click → to next week - schedule is gone ✅
3. Click → again - schedule is gone ✅

✅ **All instances removed from all weeks!**

---

### Test 3: Delete Recurring Schedule (From Future Week)

#### Step 1: Create Another Recurring Schedule
1. Go back to current week (Oct 2, 2025)
2. Click **"+ New Schedule"**
3. Select **Friday, Oct 4**
4. Time: 14:00 - 15:00
5. ☑ Check **"Repeat Weekly"**
6. Click **"Create Schedule"**

✅ Schedule appears on Friday in blue

#### Step 2: Navigate to Future Week
1. Click → to go to Oct 11 week
2. Look at Friday (Oct 11)

✅ Schedule appears in purple with 🔄 Recurring

#### Step 3: Delete from Future Week
1. On Friday, Oct 11, click **"Delete"** on the purple schedule
2. See confirmation:
```
⚠️ "This is a recurring schedule. Deleting it will 
   remove all weekly instances. Are you sure?"
```
3. Click **"OK"**

✅ See success message:
```
✅ "Recurring schedule and all instances deleted successfully!"
```

#### Step 4: Verify Complete Deletion
1. Current week (Oct 11) - Friday schedule is gone ✅
2. Click ← back to original week (Oct 4) - Friday schedule is gone ✅
3. Click → to future weeks - Friday schedule is gone everywhere ✅

✅ **Deleted from any week removes all instances!**

---

## 🎨 Visual Verification

### What You Should See

#### Original Week (Where it was created)
```
Day: Thursday
Date: Oct 3

┌─────────────────────────────────┐
│ 09:00 - 10:00                   │  ← BLUE gradient
│                  🗑️ Delete      │
└─────────────────────────────────┘
```

#### Future Weeks (Recurring instances)
```
Day: Thursday
Date: Oct 10, 17, 24, 31...

┌─────────────────────────────────┐
│ 09:00 - 10:00                   │  ← PURPLE gradient
│ 🔄 Recurring     🗑️ Delete      │
└─────────────────────────────────┘
```

---

## ⚠️ Common Issues to Check

### Issue 1: Recurring schedule doesn't appear in future weeks

**Symptoms:**
- Created schedule with "Repeat Weekly" checked
- Only appears in original week
- Future weeks don't show it

**Check:**
1. Backend is running? (`npm run dev` in backend folder)
2. Frontend is running? (`npm run dev` in frontend folder)
3. Check browser console for errors (F12)

**Solution:**
```bash
# Restart backend
cd "d:\Internship Projects\scheduler-app\backend"
npm run dev

# Restart frontend
cd "d:\Internship Projects\scheduler-app\frontend"
npm run dev
```

### Issue 2: Can't delete recurring instances

**Symptoms:**
- No delete button on purple recurring instances
- Or delete button doesn't work

**Check:**
1. Frontend code has latest changes
2. Build frontend: `npm run build` in frontend folder
3. Refresh browser (Ctrl + F5)

### Issue 3: Delete only removes from one week

**Symptoms:**
- Clicked delete on recurring schedule
- Only removed from current week
- Still appears in other weeks

**Check:**
1. Backend received latest code changes
2. Restart backend
3. Check database: `SELECT * FROM schedules;`

---

## 🔍 Debugging Steps

### Check Backend Logs
```bash
# In backend terminal, you should see:
Server is running on port 3001

# When fetching schedules:
GET /api/schedules?start_date=2025-10-06&end_date=2025-10-12

# When deleting:
DELETE /api/schedules/:id
```

### Check Browser Console
```javascript
// Press F12 in browser, go to Console tab
// You should see API calls:
GET http://localhost:3001/api/schedules?start_date=2025-10-06&end_date=2025-10-12
DELETE http://localhost:3001/api/schedules/1
```

### Check Database
```bash
# In backend folder:
cd "d:\Internship Projects\scheduler-app\backend"

# Open SQLite database:
sqlite3 scheduler.db

# Check schedules:
SELECT * FROM schedules;

# You should see columns:
# id | date | start_time | end_time | is_recurring | day_of_week
```

---

## ✅ Expected Behavior Summary

| Action | Current Week | Future Weeks | Database |
|--------|--------------|--------------|----------|
| **Create recurring** | Blue schedule appears | Purple instances appear | 1 record created |
| **Delete from original** | Schedule removed | All instances removed | Record deleted |
| **Delete from future** | Original removed | All instances removed | Record deleted |
| **Create regular** | Blue schedule appears | Nothing | 1 record created |
| **Delete regular** | Schedule removed | N/A | Record deleted |

---

## 🎯 Success Criteria

### ✅ Test Passed If:

1. **Create Recurring:**
   - ✅ Checkbox "Repeat Weekly" works
   - ✅ Schedule appears in blue in original week
   - ✅ Schedule appears in purple in ALL future weeks
   - ✅ Purple instances show 🔄 Recurring label
   - ✅ All instances show Delete button

2. **Delete Recurring:**
   - ✅ Confirmation dialog appears with warning
   - ✅ Success message mentions "all instances"
   - ✅ Schedule removed from original week
   - ✅ All purple instances removed from future weeks
   - ✅ Can delete from any week (original or future)

3. **Visual Indicators:**
   - ✅ Blue = Original/Non-recurring
   - ✅ Purple = Recurring instance
   - ✅ 🔄 icon = Recurring
   - ✅ Delete button = Always visible

---

## 🚀 Quick Test Commands

### Start Everything
```powershell
# Terminal 1: Backend
cd "d:\Internship Projects\scheduler-app\backend"
npm run dev

# Terminal 2: Frontend
cd "d:\Internship Projects\scheduler-app\frontend"
npm run dev

# Open browser:
http://localhost:3000
```

### Build Frontend
```powershell
cd "d:\Internship Projects\scheduler-app\frontend"
npm run build
```

### Check for Errors
```powershell
# Frontend build check
cd "d:\Internship Projects\scheduler-app\frontend"
npm run build

# If successful, you'll see:
# ✓ built in XXXms
```

---

## 🎊 Final Verification

### Complete Test Checklist:

- [ ] Create recurring schedule on Thursday
- [ ] See blue schedule in current week
- [ ] Navigate to next week
- [ ] See purple schedule with 🔄 Recurring
- [ ] Navigate multiple weeks forward
- [ ] Schedule appears on every Thursday
- [ ] Delete from future week (purple instance)
- [ ] See warning about "all instances"
- [ ] Confirm deletion
- [ ] All instances disappear (including original)
- [ ] Create another recurring schedule
- [ ] Delete from original week (blue)
- [ ] All instances disappear again

**If all checkboxes ✅, everything is working perfectly!**

---

## 📞 Support

If something doesn't work:

1. Check both terminals are running
2. Refresh browser (Ctrl + F5)
3. Check browser console (F12) for errors
4. Check backend terminal for errors
5. Rebuild frontend: `npm run build`
6. Restart both servers

---

**Test it now at http://localhost:3000!** 🚀
