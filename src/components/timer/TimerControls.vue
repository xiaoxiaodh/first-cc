<template>
  <div class="flex items-center gap-3">
    <button
      v-if="status === 'idle'"
      @click="$emit('start')"
      class="flex items-center gap-2 px-8 py-3 bg-tomato hover:bg-tomato/90 text-white rounded-xl font-medium transition-colors shadow-lg shadow-tomato/20"
    >
      <Play class="w-5 h-5" />
      开始
    </button>
    <button
      v-else-if="status === 'running'"
      @click="$emit('pause')"
      class="flex items-center gap-2 px-8 py-3 bg-apple-surface hover:bg-apple-border text-white rounded-xl font-medium transition-colors"
    >
      <Pause class="w-5 h-5" />
      暂停
    </button>
    <button
      v-else-if="status === 'paused'"
      @click="$emit('resume')"
      class="flex items-center gap-2 px-8 py-3 bg-tomato hover:bg-tomato/90 text-white rounded-xl font-medium transition-colors shadow-lg shadow-tomato/20"
    >
      <Play class="w-5 h-5" />
      继续
    </button>

    <button
      v-if="status === 'paused'"
      @click="$emit('reset')"
      class="flex items-center gap-2 px-6 py-3 bg-apple-surface hover:bg-apple-border text-white/70 hover:text-white rounded-xl font-medium transition-colors"
    >
      <RotateCcw class="w-4 h-4" />
      重置
    </button>

    <button
      v-if="canSkip"
      @click="$emit('skip')"
      class="flex items-center gap-2 px-6 py-3 bg-apple-surface hover:bg-apple-border text-white/70 hover:text-white rounded-xl font-medium transition-colors"
    >
      <SkipForward class="w-4 h-4" />
      跳过
    </button>
  </div>
</template>

<script setup lang="ts">
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-vue-next'
import type { TimerStatus } from '@/types/timer'

defineProps<{
  status: TimerStatus
  canSkip: boolean
}>()

defineEmits<{
  (e: 'start'): void
  (e: 'pause'): void
  (e: 'resume'): void
  (e: 'reset'): void
  (e: 'skip'): void
}>()
</script>