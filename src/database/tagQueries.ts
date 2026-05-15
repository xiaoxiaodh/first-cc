import { getDatabase } from './index'
import type { Tag } from '@/types/task'

export async function fetchAllTags(): Promise<Tag[]> {
  const db = getDatabase()
  return await db.select<Tag[]>('SELECT * FROM tags ORDER BY created_at DESC')
}

export async function createTag(name: string, color: string): Promise<void> {
  const db = getDatabase()
  const now = Math.floor(Date.now() / 1000)
  await db.execute(
    'INSERT INTO tags (name, color, created_at) VALUES ($1, $2, $3)',
    [name, color, now]
  )
}

export async function updateTagColor(id: number, color: string): Promise<void> {
  const db = getDatabase()
  await db.execute('UPDATE tags SET color=$1 WHERE id=$2', [color, id])
}

export async function deleteTag(id: number): Promise<void> {
  const db = getDatabase()
  await db.execute('DELETE FROM tags WHERE id=$1', [id])
}