export type TimerMode = 'work' | 'short_break' | 'long_break'
export type TimerStatus = 'idle' | 'running' | 'paused'

export interface PomodoroRecord {
  id: number
  task_id: number | null
  mode: TimerMode
  duration: number
  completed_at: number
}

export const MODE_LABELS: Record<TimerMode, string> = {
  work: '专注',
  short_break: '短休息',
  long_break: '长休息',
}

export const MODE_COLORS: Record<TimerMode, string> = {
  work: '#e74c3c',
  short_break: '#2ecc71',
  long_break: '#2ecc71',
}