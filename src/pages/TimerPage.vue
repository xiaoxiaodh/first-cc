<template>
  <div class="flex flex-col items-center justify-center h-full gap-8">
    <!-- Mode Switch -->
    <ModeSwitch :mode="timerStore.mode" @change="timerStore.setMode" />

    <!-- Timer -->
    <div class="flex flex-col items-center">
      <CircularProgress
        :progress="timerStore.progress"
        :formatted-time="timerStore.formattedTime"
        :mode-label="timerStore.modeLabel"
        :mode-color="timerStore.modeColor"
        :current-pomodoro-count="timerStore.currentPomodoroCount"
        :long-break-interval="settingsStore.longBreakInterval"
        :is-running="timerStore.status === 'running'"
      />
    </div>

    <!-- Controls -->
    <TimerControls
      :status="timerStore.status"
      :can-skip="timerStore.canSkip"
      @start="handleStart"
      @pause="handlePause"
      @resume="handleResume"
      @reset="handleReset"
      @skip="timerStore.skip"
    />

    <!-- Task Association -->
    <TaskAssociation
      :associated-task="associatedTask"
      :task-color="taskColor"
      @select="showTaskSelect = true"
    />

    <!-- Task Select Modal -->
    <BaseModal v-model="showTaskSelect" title="选择关联任务">
      <div class="mt-4 max-h-60 overflow-y-auto space-y-2">
        <div
          v-for="task in tasks"
          :key="task.id"
          class="p-3 rounded-xl cursor-pointer hover:bg-white/10 transition-colors flex items-center gap-3"
          @click="selectTask(task)"
        >
          <div class="w-1 h-8 rounded-full" :style="{ backgroundColor: getTagColor(task.tag_id) }"></div>
          <div class="flex-1 min-w-0">
            <p class="text-sm text-white truncate">{{ task.title }}</p>
          </div>
        </div>
        <div v-if="tasks.length === 0" class="text-center text-white/40 py-8">
          <p class="text-sm">暂无任务</p>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useTimerStore } from '@/stores/timerStore'
import { useSettingsStore } from '@/stores/settingsStore'
import { useTaskStore } from '@/stores/taskStore'
import { useTagStore } from '@/stores/tagStore'
import { useTimer } from '@/composables/useTimer'
import ModeSwitch from '@/components/timer/ModeSwitch.vue'
import CircularProgress from '@/components/timer/CircularProgress.vue'
import TimerControls from '@/components/timer/TimerControls.vue'
import TaskAssociation from '@/components/timer/TaskAssociation.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import type { Task } from '@/types/task'

const timerStore = useTimerStore()
const settingsStore = useSettingsStore()
const taskStore = useTaskStore()
const tagStore = useTagStore()
const { startTicking, stopTicking } = useTimer()

const showTaskSelect = ref(false)

const tasks = computed(() => taskStore.filteredTasks.filter(t => !t.completed))

const associatedTask = computed(() => {
  if (!timerStore.associatedTaskId) return null
  return tasks.value.find(t => t.id === timerStore.associatedTaskId) ?? null
})

const taskColor = computed(() => {
  if (!associatedTask.value) return null
  const tag = tagStore.tags.find(t => t.id === associatedTask.value?.tag_id)
  return tag?.color ?? '#e74c3c'
})

function getTagColor(tagId: number | null): string {
  if (!tagId) return '#e74c3c'
  const tag = tagStore.tags.find(t => t.id === tagId)
  return tag?.color ?? '#e74c3c'
}

function handleStart() {
  timerStore.start()
  startTicking()
}

function handlePause() {
  timerStore.pause()
  stopTicking()
}

function handleResume() {
  timerStore.resume()
  startTicking()
}

function handleReset() {
  timerStore.reset()
  stopTicking()
}

function selectTask(task: Task) {
  timerStore.setTask(task.id)
  showTaskSelect.value = false
}

onMounted(() => {
  taskStore.fetchTasks()
  tagStore.loadTags()
})

watch(() => timerStore.mode, () => {
  timerStore.reset()
}, { immediate: false })
</script>