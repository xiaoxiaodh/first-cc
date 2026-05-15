<template>
  <div class="flex items-center gap-1.5 bg-white/5 rounded-xl p-1">
    <button
      v-for="m in modes"
      :key="m.value"
      @click="$emit('change', m.value)"
      :class="[
        'px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
        mode === m.value
          ? 'bg-white/10 text-white shadow-sm'
          : 'text-white/40 hover:text-white/70'
      ]"
    >
      {{ m.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { TimerMode } from '@/types/timer'

defineProps<{
  mode: TimerMode
}>()

defineEmits<{
  (e: 'change', mode: TimerMode): void
}>()

const modes = [
  { value: 'work' as TimerMode, label: '专注' },
  { value: 'short_break' as TimerMode, label: '短休息' },
  { value: 'long_break' as TimerMode, label: '长休息' },
]
</script>