<template>
  <BaseCard class="p-6">
    <h3 class="text-sm font-medium text-white/60 mb-4">数据管理</h3>
    <div class="space-y-3">
      <button
        @click="handleExport"
        class="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-white transition-colors"
      >
        <Download class="w-4 h-4" />
        导出数据
      </button>
      <button
        @click="showClearConfirm = true"
        class="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-white transition-colors"
      >
        <Eraser class="w-4 h-4" />
        清除今日数据
      </button>
      <button
        @click="showResetConfirm = true"
        class="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500/10 hover:bg-red-500/20 rounded-xl text-sm text-red-400 transition-colors"
      >
        <RotateCcw class="w-4 h-4" />
        恢复默认设置
      </button>
    </div>

    <!-- Clear confirm -->
    <div v-if="showClearConfirm" class="mt-4 p-4 bg-white/5 rounded-xl">
      <p class="text-sm text-white/70 mb-3">确定要清除今天的番茄记录吗？</p>
      <div class="flex gap-2">
        <button @click="handleClear" class="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30">清除</button>
        <button @click="showClearConfirm = false" class="px-4 py-2 text-white/50 text-sm hover:text-white">取消</button>
      </div>
    </div>

    <!-- Reset confirm -->
    <div v-if="showResetConfirm" class="mt-4 p-4 bg-white/5 rounded-xl">
      <p class="text-sm text-white/70 mb-3">确定要恢复所有默认设置吗？</p>
      <div class="flex gap-2">
        <button @click="handleReset" class="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30">恢复</button>
        <button @click="showResetConfirm = false" class="px-4 py-2 text-white/50 text-sm hover:text-white">取消</button>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Download, Eraser, RotateCcw } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import { useSettingsStore } from '@/stores/settingsStore'
import { clearTodayRecords } from '@/database/pomodoroQueries'
import { exportDataToJson } from '@/utils/export'

const settingsStore = useSettingsStore()
const showClearConfirm = ref(false)
const showResetConfirm = ref(false)

async function handleExport() {
  const data = {
    settings: settingsStore.$state,
  }
  exportDataToJson(data, `pomodoro-data-${new Date().toISOString().split('T')[0]}.json`)
}

async function handleClear() {
  await clearTodayRecords()
  showClearConfirm.value = false
}

async function handleReset() {
  await settingsStore.resetToDefaults()
  showResetConfirm.value = false
}
</script>