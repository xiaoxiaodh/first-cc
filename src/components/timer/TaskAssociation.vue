<template>
  <div class="mt-6">
    <div v-if="associatedTask" class="glass-card p-4 cursor-pointer hover:bg-white/10 transition-colors" @click="$emit('select')">
      <div class="flex items-center gap-3">
        <div class="w-1 h-8 rounded-full" :style="{ backgroundColor: taskColor || '#e74c3c' }"></div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-white truncate">{{ associatedTask.title }}</p>
          <p class="text-xs text-white/40">当前关联任务</p>
        </div>
      </div>
    </div>
    <div v-else class="glass-card p-4 cursor-pointer hover:bg-white/10 transition-colors" @click="$emit('select')">
      <div class="flex items-center gap-3 text-white/40">
        <Target class="w-5 h-5" />
        <span class="text-sm">选择一个任务开始专注</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Target } from 'lucide-vue-next'
import type { Task } from '@/types/task'

defineProps<{
  associatedTask: Task | null
  taskColor: string | null
}>()

defineEmits<{
  (e: 'select'): void
}>()
</script>