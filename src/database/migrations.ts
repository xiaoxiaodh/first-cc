import type Database from '@tauri-apps/plugin-sql'

export async function runMigrations(db: Database): Promise<void> {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS tags (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      color TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      tag_id INTEGER,
      priority INTEGER DEFAULT 0,
      due_date INTEGER,
      completed INTEGER DEFAULT 0,
      pomodoros INTEGER DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE SET NULL
    );
    CREATE TABLE IF NOT EXISTS pomodoro_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER,
      mode TEXT NOT NULL,
      duration INTEGER NOT NULL,
      completed_at INTEGER NOT NULL,
      FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE SET NULL
    );
  `)
}