<template>
  <div class="flex flex-col h-full gap-4">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-semibold text-white">任务列表</h2>
      <div class="flex items-center gap-2">
        <button
          @click="showTagManager = true"
          class="px-3 py-2 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5"
        >
          <Tags class="w-4 h-4" />
          标签管理
        </button>
        <button
          @click="openCreate"
          class="px-4 py-2 bg-tomato hover:bg-tomato/90 text-white rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          <Plus class="w-4 h-4" />
          新建任务
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex items-center gap-3 flex-wrap">
      <div class="relative flex-1 min-w-[200px]">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          v-model="taskStore.searchQuery"
          type="text"
          placeholder="搜索任务..."
          class="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-tomato/50 focus:ring-1 focus:ring-tomato/30"
        />
      </div>
      <BaseSelect
        v-model="taskStore.statusFilter"
        :options="[
          { value: 'all', label: '全部' },
          { value: 'active', label: '待完成' },
          { value: 'completed', label: '已完成' },
        ]"
      />
      <BaseSelect
        v-model="sortValue"
        :options="[
          { value: 'created_at_desc', label: '创建时间 ↓' },
          { value: 'created_at_asc', label: '创建时间 ↑' },
          { value: 'due_date_desc', label: '截止日期 ↓' },
          { value: 'due_date_asc', label: '截止日期 ↑' },
          { value: 'priority_desc', label: '优先级 ↓' },
          { value: 'priority_asc', label: '优先级 ↑' },
        ]"
      />
    </div>

    <!-- Task List -->
    <div class="flex-1 overflow-y-auto space-y-2">
      <TaskCard
        v-for="task in taskStore.filteredTasks"
        :key="task.id"
        :task="task"
        :tag-color="getTagColor(task.tag_id)"
        :tag="getTag(task.tag_id)"
        @toggle="taskStore.toggleComplete(task.id)"
        @edit="openEdit(task)"
        @delete="taskStore.deleteTask(task.id)"
      />

      <div v-if="taskStore.filteredTasks.length === 0" class="flex flex-col items-center justify-center py-16 text-center">
        <ClipboardList class="w-16 h-16 text-white/10 mb-4" />
        <p class="text-white/40 text-sm">暂无任务，添加一个开始专注吧</p>
      </div>
    </div>

    <!-- Create/Edit Task Modal -->
    <TaskForm v-model="showTaskForm" :is-edit="isEditing" :initial-data="editingTask" @submit="handleSubmit" />

    <!-- Tag Manager Modal -->
    <TagManager v-model="showTagManager" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Search, Plus, Tags, ClipboardList } from 'lucide-vue-next'
import { useTaskStore } from '@/stores/taskStore'
import { useTagStore } from '@/stores/tagStore'
import TaskCard from '@/components/task/TaskCard.vue'
import TaskForm from '@/components/task/TaskForm.vue'
import TagManager from '@/components/task/TagManager.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import type { Task, TaskFormData } from '@/types/task'

const taskStore = useTaskStore()
const tagStore = useTagStore()

const showTaskForm = ref(false)
const showTagManager = ref(false)
const isEditing = ref(false)
const editingTaskId = ref<number | null>(null)
const editingTask = ref<TaskFormData | undefined>(undefined)

const sortValue = computed({
  get() {
    return `${taskStore.sortField}_${taskStore.sortOrder}`
  },
  set(val: string) {
    const [field, order] = val.split('_')
    taskStore.sortField = field as 'created_at' | 'due_date' | 'priority'
    taskStore.sortOrder = order as 'asc' | 'desc'
  }
})

function getTag(tagId: number | null) {
  if (!tagId) return null
  return tagStore.tags.find(t => t.id === tagId) ?? null
}

function getTagColor(tagId: number | null): string {
  if (!tagId) return '#e74c3c'
  const tag = tagStore.tags.find(t => t.id === tagId)
  return tag?.color ?? '#e74c3c'
}

function openCreate() {
  isEditing.value = false
  editingTaskId.value = null
  editingTask.value = undefined
  showTaskForm.value = true
}

function openEdit(task: Task) {
  isEditing.value = true
  editingTaskId.value = task.id
  editingTask.value = {
    title: task.title,
    description: task.description,
    tag_id: task.tag_id,
    priority: task.priority,
    due_date: task.due_date ? new Date(task.due_date * 1000).toISOString().split('T')[0] : null,
  }
  showTaskForm.value = true
}

async function handleSubmit(data: TaskFormData) {
  if (isEditing.value && editingTaskId.value !== null) {
    await taskStore.updateTask(editingTaskId.value, data)
  } else {
    await taskStore.createTask(data)
  }
}

onMounted(() => {
  taskStore.fetchTasks()
  tagStore.loadTags()
})
</script>