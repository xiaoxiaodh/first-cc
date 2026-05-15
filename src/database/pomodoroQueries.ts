import { getDatabase } from './index'
import type { PomodoroRecord, TimerMode } from '@/types/timer'

export async function createPomodoroRecord(
  taskId: number | null,
  mode: TimerMode,
  duration: number
): Promise<void> {
  const db = getDatabase()
  const now = Math.floor(Date.now() / 1000)
  await db.execute(
    'INSERT INTO pomodoro_records (task_id, mode, duration, completed_at) VALUES ($1, $2, $3, $4)',
    [taskId, mode, duration, now]
  )
}

export async function fetchTodayPomodoros(): Promise<PomodoroRecord[]> {
  const db = getDatabase()
  const todayStart = Math.floor(new Date(new Date().setHours(0, 0, 0, 0)).getTime() / 1000)
  const todayEnd = todayStart + 86400
  return await db.select<PomodoroRecord[]>(
    'SELECT * FROM pomodoro_records WHERE completed_at >= $1 AND completed_at < $2',
    [todayStart, todayEnd]
  )
}

export async function fetchWeekPomodoros(): Promise<PomodoroRecord[]> {
  const db = getDatabase()
  const now = Math.floor(Date.now() / 1000)
  const weekStart = now - 7 * 86400
  return await db.select<PomodoroRecord[]>(
    'SELECT * FROM pomodoro_records WHERE completed_at >= $1',
    [weekStart]
  )
}

export async function fetchTagDistribution(): Promise<{ tag_name: string; tag_color: string; total_minutes: number }[]> {
  const db = getDatabase()
  return await db.select(
    `SELECT tg.name as tag_name, tg.color as tag_color,
     SUM(p.duration) / 60 as total_minutes
     FROM pomodoro_records p
     LEFT JOIN tasks t ON p.task_id = t.id
     LEFT JOIN tags tg ON t.tag_id = tg.id
     WHERE p.mode = 'work'
     GROUP BY tg.id`
  )
}

export async function fetchRecentRecords(limit: number = 50): Promise<any[]> {
  const db = getDatabase()
  return await db.select(
    `SELECT p.*, t.title as task_title, tg.name as tag_name, tg.color as tag_color
     FROM pomodoro_records p
     LEFT JOIN tasks t ON p.task_id = t.id
     LEFT JOIN tags tg ON t.tag_id = tg.id
     ORDER BY p.completed_at DESC LIMIT $1`,
    [limit]
  )
}

export async function clearTodayRecords(): Promise<void> {
  const db = getDatabase()
  const todayStart = Math.floor(new Date(new Date().setHours(0, 0, 0, 0)).getTime() / 1000)
  const todayEnd = todayStart + 86400
  await db.execute(
    'DELETE FROM pomodoro_records WHERE completed_at >= $1 AND completed_at < $2',
    [todayStart, todayEnd]
  )
}

export async function calculateStreak(): Promise<number> {
  const db = getDatabase()
  const records = await db.select<{ completed_at: number }[]>(
    `SELECT completed_at FROM pomodoro_records WHERE mode = 'work' ORDER BY completed_at DESC`
  )

  if (records.length === 0) return 0

  const todayDate = new Date()
  todayDate.setHours(0, 0, 0, 0)
  const todayEpoch = Math.floor(todayDate.getTime() / 1000)

  const daySet = new Set<number>()
  for (const r of records) {
    const dayNum = Math.floor(r.completed_at / 86400)
    daySet.add(dayNum)
  }

  let streak = 0
  const todayDayNum = Math.floor(todayEpoch / 86400)
  for (let i = todayDayNum; i >= todayDayNum - 365; i--) {
    if (daySet.has(i)) {
      streak++
    } else if (i < todayDayNum) {
      break
    }
  }
  return streak
}