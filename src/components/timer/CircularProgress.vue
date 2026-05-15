<template>
  <div class="relative flex flex-col items-center">
    <div class="relative w-72 h-72">
      <svg viewBox="0 0 200 200" class="w-full h-full transform -rotate-90">
        <!-- Background track -->
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          stroke-width="8"
          stroke-linecap="round"
        />
        <!-- Progress arc -->
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          :stroke="modeColor"
          stroke-width="8"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
          class="transition-all duration-1000 ease-linear"
        />
      </svg>
      <!-- Center text -->
      <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span class="text-5xl font-semibold text-white tracking-tight">{{ formattedTime }}</span>
        <span class="text-sm text-white/50 mt-1">{{ modeLabel }}</span>
      </div>
    </div>
    <!-- Pomodoro indicator -->
    <div class="flex gap-2 mt-4">
      <div
        v-for="i in longBreakInterval"
        :key="i"
        :class="[
          'w-2.5 h-2.5 rounded-full transition-all duration-300',
          i <= currentPomodoroCount ? 'bg-tomato' : 'bg-white/20',
          i === currentPomodoroCount + 1 && isRunning ? 'animate-pulse-glow' : ''
        ]"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  progress: number
  formattedTime: string
  modeLabel: string
  modeColor: string
  currentPomodoroCount: number
  longBreakInterval: number
  isRunning: boolean
}>()

const circumference = 2 * Math.PI * 88
const dashOffset = computed(() => circumference * (1 - props.progress))
</script>