import { onUnmounted } from 'vue'
import { useTimerStore } from '@/stores/timerStore'

let intervalId: ReturnType<typeof setInterval> | null = null

export function useTimer() {
  const timerStore = useTimerStore()

  function startTicking() {
    if (intervalId) clearInterval(intervalId)
    intervalId = setInterval(() => {
      timerStore.tick()
    }, 1000)
  }

  function stopTicking() {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  onUnmounted(() => {
    stopTicking()
  })

  return { startTicking, stopTicking }
}