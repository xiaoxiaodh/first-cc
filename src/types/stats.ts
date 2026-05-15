export interface DailyStats {
  todayPomodoros: number
  todayFocusMinutes: number
  currentStreak: number
}

export interface WeeklyData {
  day: string
  count: number
}

export interface TagDistribution {
  tagName: string
  tagColor: string
  minutes: number
}