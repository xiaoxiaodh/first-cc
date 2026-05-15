import { getDatabase } from './index'
import type { Task, TaskFormData } from '@/types/task'

export async function fetchAllTasks(): Promise<Task[]> {
  const db = getDatabase()
  return await db.select<Task[]>(
    'SELECT * FROM tasks ORDER BY created_at DESC'
  )
}

export async function createTask(data: TaskFormData): Promise<void> {
  const db = getDatabase()
  const now = Math.floor(Date.now() / 1000)
  const dueDate = data.due_date ? Math.floor(new Date(data.due_date).getTime() / 1000) : null
  await db.execute(
    'INSERT INTO tasks (title, description, tag_id, priority, due_date, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7)',
    [data.title, data.description, data.tag_id, data.priority, dueDate, now, now]
  )
}

export async function updateTask(id: number, data: TaskFormData): Promise<void> {
  const db = getDatabase()
  const now = Math.floor(Date.now() / 1000)
  const dueDate = data.due_date ? Math.floor(new Date(data.due_date).getTime() / 1000) : null
  await db.execute(
    'UPDATE tasks SET title=$1, description=$2, tag_id=$3, priority=$4, due_date=$5, updated_at=$6 WHERE id=$7',
    [data.title, data.description, data.tag_id, data.priority, dueDate, now, id]
  )
}

export async function toggleTaskComplete(id: number, completed: number): Promise<void> {
  const db = getDatabase()
  const now = Math.floor(Date.now() / 1000)
  await db.execute(
    'UPDATE tasks SET completed=$1, updated_at=$2 WHERE id=$3',
    [completed, now, id]
  )
}

export async function deleteTask(id: number): Promise<void> {
  const db = getDatabase()
  await db.execute('DELETE FROM tasks WHERE id=$1', [id])
}

export async function incrementTaskPomodoros(taskId: number): Promise<void> {
  const db = getDatabase()
  await db.execute(
    'UPDATE tasks SET pomodoros = pomodoros + 1 WHERE id=$1',
    [taskId]
  )
}