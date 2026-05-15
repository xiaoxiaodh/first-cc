import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TimerMode, TimerStatus } from '@/types/timer'
import { MODE_LABELS, MODE_COLORS } from '@/types/timer'
import { useSettingsStore } from './settingsStore'
import { createPomodoroRecord } from '@/database/pomodoroQueries'
import { incrementTaskPomodoros } from '@/database/taskQueries'
import { notifyPomodoroComplete } from '@/utils/notification'

export const useTimerStore = defineStore('timer', () => {
  const settingsStore = useSettingsStore()

  const mode = ref<TimerMode>('work')
  const status = ref<TimerStatus>('idle')
  const remainingSeconds = ref(25 * 60)
  const totalSeconds = ref(25 * 60)
  const currentPomodoroCount = ref(0)
  const associatedTaskId = ref<number | null>(null)

  const progress = computed(() => {
    if (totalSeconds.value === 0) return 0
    return (totalSeconds.value - remainingSeconds.value) / totalSeconds.value
  })

  const modeLabel = computed(() => MODE_LABELS[mode.value])
  const modeColor = computed(() => MODE_COLORS[mode.value])
  const formattedTime = computed(() => {
    const m = Math.floor(remainingSeconds.value / 60)
    const s = remainingSeconds.value % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  })

  const canSkip = computed(() => status.value !== 'idle')

  function setMode(newMode: TimerMode) {
    mode.value = newMode
    const duration =
      newMode === 'work'
        ? settingsStore.workDuration
        : newMode === 'short_break'
        ? settingsStore.shortBreakDuration
        : settingsStore.longBreakDuration
    totalSeconds.value = duration * 60
    remainingSeconds.value = duration * 60
    status.value = 'idle'
  }

  function setTask(taskId: number | null) {
    associatedTaskId.value = taskId
  }

  function start() {
    if (status.value === 'running') return
    status.value = 'running'
  }

  function pause() {
    if (status.value !== 'running') return
    status.value = 'paused'
  }

  function resume() {
    if (status.value !== 'paused') return
    status.value = 'running'
  }

  function reset() {
    status.value = 'idle'
    const duration =
      mode.value === 'work'
        ? settingsStore.workDuration
        : mode.value === 'short_break'
        ? settingsStore.shortBreakDuration
        : settingsStore.longBreakDuration
    totalSeconds.value = duration * 60
    remainingSeconds.value = duration * 60
  }

  function tick() {
    if (status.value !== 'running') return
    remainingSeconds.value--
    if (remainingSeconds.value <= 0) {
      remainingSeconds.value = 0
      completePhase()
    }
  }

  async function completePhase() {
    status.value = 'idle'
    const currentMode = mode.value
    const duration = totalSeconds.value

    if (currentMode === 'work') {
      await createPomodoroRecord(associatedTaskId.value, 'work', duration)
      if (associatedTaskId.value !== null) {
        await incrementTaskPomodoros(associatedTaskId.value)
      }
      currentPomodoroCount.value++
      notifyPomodoroComplete('work')
      if (currentPomodoroCount.value >= settingsStore.longBreakInterval) {
        currentPomodoroCount.value = 0
        setMode('long_break')
      } else {
        setMode('short_break')
      }
    } else {
      notifyPomodoroComplete(currentMode)
      setMode('work')
    }
  }

  function skip() {
    const currentMode = mode.value
    status.value = 'idle'
    if (currentMode === 'work') {
      if (currentPomodoroCount.value >= settingsStore.longBreakInterval - 1) {
        currentPomodoroCount.value = 0
        setMode('long_break')
      } else {
        currentPomodoroCount.value++
        setMode('short_break')
      }
    } else {
      setMode('work')
    }
  }

  return {
    mode,
    status,
    remainingSeconds,
    totalSeconds,
    currentPomodoroCount,
    associatedTaskId,
    progress,
    modeLabel,
    modeColor,
    formattedTime,
    canSkip,
    setMode,
    setTask,
    start,
    pause,
    resume,
    reset,
    tick,
    completePhase,
    skip,
  }
})