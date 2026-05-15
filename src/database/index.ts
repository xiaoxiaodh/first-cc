import Database from '@tauri-apps/plugin-sql'
import { runMigrations } from './migrations'

let db: Database | null = null

export async function initDatabase(): Promise<Database> {
  if (db) return db
  db = await Database.load('sqlite:pomodoro.db')
  await runMigrations(db)
  return db
}

export function getDatabase(): Database {
  if (!db) throw new Error('Database not initialized')
  return db
}