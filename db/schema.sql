PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, password TEXT NOT NULL,
  name TEXT NOT NULL, studentId TEXT, className TEXT, dormitory TEXT,
  role TEXT NOT NULL DEFAULT 'user', phone TEXT
);

CREATE TABLE IF NOT EXISTS records (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date TEXT NOT NULL, temperature REAL, health TEXT, sleep TEXT,
  exercise TEXT, water INTEGER, mood TEXT,
  symptoms TEXT DEFAULT '[]', remark TEXT DEFAULT '', createdAt TEXT
);
CREATE INDEX IF NOT EXISTS idx_records_user ON records(userId);
CREATE INDEX IF NOT EXISTS idx_records_date ON records(date);

-- 另有 courses / articles / leaves / meals / workouts / bookmarks /
-- contacts / resetRequests / pets / notice 共 12 张表（完整见文件卡片）
