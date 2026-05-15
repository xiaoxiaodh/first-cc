import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { DailyStats, WeeklyData, TagDistribution } from '@/types/stats'
import { fetchTodayPomodoros, fetchWeekPomodoros, fetchTagDistribution, calculateStreak } from '@/database/pomodoroQueries'

export const useStatsStore = defineStore('stats', () => {
  const todayStats = ref<DailyStats>({ todayPomodoros: 0, todayFocusMinutes: 0, currentStreak: 0 })
  const weeklyData = ref<WeeklyData[]>([])
  const tagDistribution = ref<TagDistribution[]>([])
  const loading = ref(false)

  const totalFocusHours = computed(() => {
    return (todayStats.value.todayFocusMinutes / 60).toFixed(1)
  })

  async function refreshStats() {
    loading.value = true
    try {
      const todayRecords = await fetchTodayPomodoros()
      const todayPomodoros = todayRecords.length
      const todayFocusMinutes = todayRecords.reduce((acc, r) => acc + Math.floor(r.duration / 60), 0)
      const streak = await calculateStreak()

      todayStats.value = {
        todayPomodoros,
        todayFocusMinutes,
        currentStreak: streak,
      }

      const weekRecords = await fetchWeekPomodoros()
      const dayMap = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
      const today = new Date().getDay()
      const adjustedToday = today === 0 ? 6 : today - 1

      const data: WeeklyData[] = []
      for (let i = 6; i >= 0; i--) {
        const dayIndex = (adjustedToday - i + 7) % 7
        const dayStart = new Date()
        dayStart.setDate(dayStart.getDate() - i)
        dayStart.setHours(0, 0, 0, 0)
        const dayEnd = new Date(dayStart.getTime() + 86400000)

        const count = weekRecords.filter(r => {
          const rDate = new Date(r.completed_at * 1000)
          return rDate >= dayStart && rDate < dayEnd && r.mode === 'work'
        }).length

        data.push({ day: dayMap[dayIndex], count })
      }
      weeklyData.value = data

      const tagData = await fetchTagDistribution()
      tagDistribution.value = tagData.map(t => ({
        tagName: t.tag_name || '未分类',
        tagColor: t.tag_color || '#e74c3c',
        minutes: Math.round(t.total_minutes || 0),
      }))
    } finally {
      loading.value = false
    }
  }

  return {
    todayStats,
    weeklyData,
    tagDistribution,
    loading,
    totalFocusHours,
    refreshStats,
  }
})