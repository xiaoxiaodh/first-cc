export interface Tag {
  id: number
  name: string
  color: string
  created_at: number
}

export interface Task {
  id: number
  title: string
  description: string
  tag_id: number | null
  priority: number
  due_date: number | null
  completed: number
  pomodoros: number
  created_at: number
  updated_at: number
}

export interface TaskFormData {
  title: string
  description: string
  tag_id: number | null
  priority: number
  due_date: string | null
}

export const TAG_PRESET_COLORS = [
  '#e74c3c', '#3498db', '#2ecc71', '#f39c12',
  '#9b59b6', '#1abc9c', '#e67e22', '#34495e',
]