const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'scheduler.db');
const db = new Database(dbPath);

// Create schedules table
db.exec(`
  CREATE TABLE IF NOT EXISTS schedules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    is_recurring INTEGER DEFAULT 1,
    day_of_week INTEGER,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  
  CREATE INDEX IF NOT EXISTS idx_date ON schedules(date);
  CREATE INDEX IF NOT EXISTS idx_day_of_week ON schedules(day_of_week);
`);

console.log('✅ Database initialized successfully!');
console.log('📁 Database location:', dbPath);

db.close();
