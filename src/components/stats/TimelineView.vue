<template>
  <div class="space-y-4">
    <h3 class="text-sm font-medium text-white/60">专注记录</h3>
    <div class="space-y-3 max-h-96 overflow-y-auto">
      <div
        v-for="group in groupedRecords"
        :key="group.date"
        class="space-y-2"
      >
        <p class="text-xs font-medium text-white/30 uppercase tracking-wider">{{ group.date }}</p>
        <div
          v-for="record in group.records"
          :key="record.id"
          class="flex items-center gap-3 p-3 bg-white/5 rounded-xl"
        >
          <div class="w-8 h-8 rounded-full flex items-center justify-center" :style="{ backgroundColor: record.mode === 'work' ? '#e74c3c20' : '#2ecc7120', color: record.mode === 'work' ? '#e74c3c' : '#2ecc71' }">
            <Timer class="w-4 h-4" />
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm text-white truncate">{{ record.task_title || '未关联任务' }}</p>
            <p class="text-xs text-white/40">{{ formatTime(record.duration) }}</p>
          </div>
          <div class="w-1 h-8 rounded-full" :style="{ backgroundColor: record.tag_color || '#e74c3c' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Timer } from 'lucide-vue-next'
import { fetchRecentRecords } from '@/database/pomodoroQueries'
import { formatDate, formatTime } from '@/utils/timeFormat'

interface RecordGroup {
  date: string
  records: any[]
}

const groupedRecords = ref<RecordGroup[]>([])

onMounted(async () => {
  const records = await fetchRecentRecords(30)
  const groups: { [key: string]: any[] } = {}
  for (const r of records) {
    const date = formatDate(r.completed_at)
    if (!groups[date]) groups[date] = []
    groups[date].push(r)
  }
  groupedRecords.value = Object.entries(groups).map(([date, records]) => ({
    date,
    records,
  }))
})
</script>