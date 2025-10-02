# 🧪 Error Handling Test Script

## Manual Testing Checklist

### ✅ Test 1: Success Message
**Steps:**
1. Open http://localhost:3000
2. Click "Add Schedule"
3. Fill in valid data
4. Click "Add Schedule"

**Expected:**
- ✅ Green success banner appears
- ✅ Message: "Schedule created successfully!"
- ✅ Auto-disappears after 3 seconds
- ✅ Close button (✕) works

---

### ✅ Test 2: Validation Error (Time)
**Steps:**
1. Click "Add Schedule"
2. Set start time: 14:00
3. Set end time: 10:00
4. Click "Add Schedule"

**Expected:**
- ❌ Red error in modal
- ❌ Message: "End time must be after start time"
- ❌ Form doesn't submit

---

### ✅ Test 3: API Error (Backend Down)
**Steps:**
1. Stop backend server (Ctrl+C in backend terminal)
2. Try to create a schedule
3. Or try to navigate weeks

**Expected:**
- ❌ Red error banner at top
- ❌ Message: "Failed to load schedules. Please try again." or similar
- ❌ Close button (✕) works

---

### ✅ Test 4: Delete Confirmation
**Steps:**
1. Create a schedule
2. Click "Delete" button

**Expected:**
- ⚠️ Browser confirmation dialog
- ⚠️ Message: "Are you sure you want to delete this schedule?"
- ✅ Can cancel or confirm

---

### ✅ Test 5: Delete Success
**Steps:**
1. Create a schedule
2. Click "Delete" and confirm

**Expected:**
- ✅ Green success banner
- ✅ Message: "Schedule deleted successfully!"
- ✅ Schedule removed from calendar

---

### ✅ Test 6: Empty State
**Steps:**
1. Delete all schedules
2. Look at the calendar

**Expected:**
- 📭 Empty state appears
- 📭 Calendar icon displayed
- 📭 Message: "No schedules yet"
- 📭 "Create Schedule" button shown

---

### ✅ Test 7: Loading State
**Steps:**
1. Click "Next Week" or "Previous Week"
2. Watch quickly

**Expected:**
- ⏳ Spinner animation appears
- ⏳ Text: "Loading schedules..."
- ⏳ Then content loads

---

### ✅ Test 8: Max 2 Slots Error
**Steps:**
1. Create 2 schedules on the same day
2. Try to create a 3rd schedule on the same day

**Expected:**
- ❌ Red error banner
- ❌ Message: "Maximum 2 slots allowed per day"
- ❌ Third schedule not created

---

## 🎬 Quick Demo Script

### Demo Flow
```
1. Show empty state → "No schedules yet"
2. Create schedule → Green success message
3. Create another → Success again
4. Try 3rd on same day → Error: "Maximum 2 slots"
5. Delete one → Confirmation dialog → Success message
6. Invalid time → Validation error
```

---

## 📸 Screenshots to Take

1. ✅ Success message (green)
2. ❌ Error message (red)
3. ❌ Validation error in modal
4. 📭 Empty state
5. ⏳ Loading state
6. ⚠️ Delete confirmation

---

## 🐛 If Tests Fail

### Frontend doesn't update?
```powershell
# Hard refresh browser
Ctrl + Shift + R

# Or restart frontend
cd frontend
npm run dev
```

### Backend errors?
```powershell
# Restart backend
cd backend
npm run dev
```

### Changes not showing?
```powershell
# Check if frontend rebuilt
cd frontend
npm run build
```

---

## ✅ Expected Results

All tests should:
- ✅ Show appropriate messages
- ✅ Use proper colors (red/green)
- ✅ Display icons correctly
- ✅ Allow dismissing messages
- ✅ Auto-dismiss success messages
- ✅ Show loading indicators
- ✅ Display empty states

---

## 🎉 Success Criteria

Your error handling is perfect when:
- ✅ No browser alert() popups
- ✅ All errors show inline
- ✅ Success messages appear
- ✅ Validation works before API calls
- ✅ Empty state is helpful
- ✅ Loading states are visible
- ✅ Users understand what happened

---

**Ready to test?** Open http://localhost:3000 and follow the steps above! 🚀
