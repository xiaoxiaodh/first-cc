<template>
  <div class="space-y-6">
    <!-- Stats Cards -->
    <div class="grid grid-cols-3 gap-4">
      <StatsCard
        :value="statsStore.todayStats.todayPomodoros"
        label="今日番茄"
        :icon="Timer"
        color="#e74c3c"
      />
      <StatsCard
        :value="`${statsStore.todayStats.todayFocusMinutes}分钟`"
        label="今日专注"
        :icon="Clock"
        color="#2ecc71"
      />
      <StatsCard
        :value="statsStore.todayStats.currentStreak"
        label="连续天数"
        :icon="Flame"
        color="#f39c12"
      />
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-2 gap-4">
      <WeeklyBarChart :data="statsStore.weeklyData" />
      <TagPieChart :data="statsStore.tagDistribution" />
    </div>

    <!-- Timeline -->
    <BaseCard class="p-6">
      <TimelineView />
    </BaseCard>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Timer, Clock, Flame } from 'lucide-vue-next'
import { useStatsStore } from '@/stores/statsStore'
import BaseCard from '@/components/ui/BaseCard.vue'
import StatsCard from '@/components/stats/StatsCard.vue'
import WeeklyBarChart from '@/components/stats/WeeklyBarChart.vue'
import TagPieChart from '@/components/stats/TagPieChart.vue'
import TimelineView from '@/components/stats/TimelineView.vue'

const statsStore = useStatsStore()

onMounted(() => {
  statsStore.refreshStats()
})
</script>