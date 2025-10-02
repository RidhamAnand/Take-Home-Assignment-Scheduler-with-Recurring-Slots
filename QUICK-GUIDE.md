# 🎯 Quick Start Guide - 3 Simple Steps

## Step 1: Start Backend (30 seconds)

```powershell
cd backend
npm run dev
```

**Expected Output:**
```
[nodemon] starting `ts-node src/index.ts`
Server is running on port 3001
```

✅ **Backend is running!**

---

## Step 2: Start Frontend (30 seconds)

**Open a NEW terminal:**

```powershell
cd frontend
npm run dev
```

**Expected Output:**
```
VITE v5.4.20 ready in 668 ms

➜  Local:   http://localhost:3000/
```

✅ **Frontend is running!**

---

## Step 3: Open Browser

1. **Go to:** http://localhost:3000

2. **You should see:**
   - Weekly calendar (Sun-Sat)
   - Current week dates
   - "Add Schedule" button
   - "Previous Week" / "Next Week" buttons

✅ **App is working!**

---

## 🎮 Try It Out

### Create Your First Schedule

1. **Click** "Add Schedule" button
2. **Select** today's date
3. **Set** start time: `09:00`
4. **Set** end time: `11:00`
5. **Check** "Recurring weekly" ✓
6. **Click** "Add Schedule"

### See It Recurring

1. **Click** "Next Week" →
2. **Look** for the same day
3. **See** your schedule appear!

### Add Another Slot

1. **Click** "+ Add Slot" on the same day
2. **Set** different time: `14:00` - `16:00`
3. **Submit**
4. **See** both slots on the same day

---

## 🔥 Pro Tips

### Check if Backend is Working
```powershell
curl http://localhost:3001/health
```
Should return: `{"status":"OK",...}`

### Check Database
```powershell
cd backend
dir scheduler.db
```
You should see: `scheduler.db` file

### Restart Everything
```powershell
# Press Ctrl+C in both terminals
# Then run again:
cd backend; npm run dev
cd frontend; npm run dev
```

---

## ❌ If Something Goes Wrong

### Backend Error?
```powershell
cd backend
Remove-Item scheduler.db
node init-db.js
npm run dev
```

### Frontend Error?
```powershell
cd frontend
Remove-Item -Recurse node_modules
npm install
npm run dev
```

### Port Already in Use?
```powershell
netstat -ano | findstr :3001
taskkill /PID <number> /F
```

---

## 📊 System Check

Before you start, verify:

- [ ] Node.js installed (`node --version` → v18+)
- [ ] In correct directory (`scheduler-app/`)
- [ ] Dependencies installed (`npm install` in both folders)
- [ ] Database initialized (`node init-db.js` in backend)
- [ ] Ports 3000 and 3001 are free

---

## 🎉 That's It!

**3 Steps:**
1. Start backend → `cd backend; npm run dev`
2. Start frontend → `cd frontend; npm run dev`
3. Open browser → `http://localhost:3000`

**You're done!** 🚀

---

## 🆘 Need Help?

Check these files:
- `SUCCESS.md` - Full success documentation
- `CHECKLIST.md` - Testing checklist
- `FIXED.md` - What was fixed
- `README-NEW.md` - Complete README

---

**Status: ✅ READY TO GO**

Open http://localhost:3000 now! 🎊
