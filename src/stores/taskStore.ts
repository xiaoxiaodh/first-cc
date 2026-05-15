import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, TaskFormData } from '@/types/task'
import {
  fetchAllTasks,
  createTask as dbCreateTask,
  updateTask as dbUpdateTask,
  toggleTaskComplete as dbToggleComplete,
  deleteTask as dbDeleteTask,
} from '@/database/taskQueries'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([])
  const loading = ref(false)
  const searchQuery = ref('')
  const selectedTagIds = ref<number[]>([])
  const statusFilter = ref<'all' | 'active' | 'completed'>('all')
  const sortField = ref<'created_at' | 'due_date' | 'priority'>('created_at')
  const sortOrder = ref<'asc' | 'desc'>('desc')

  const filteredTasks = computed(() => {
    let result = [...tasks.value]

    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(t => t.title.toLowerCase().includes(q))
    }

    if (selectedTagIds.value.length > 0) {
      result = result.filter(t => t.tag_id !== null && selectedTagIds.value.includes(t.tag_id))
    }

    if (statusFilter.value === 'active') {
      result = result.filter(t => t.completed === 0)
    } else if (statusFilter.value === 'completed') {
      result = result.filter(t => t.completed === 1)
    }

    result.sort((a, b) => {
      const field = sortField.value
      const order = sortOrder.value === 'asc' ? 1 : -1
      const aVal = a[field] ?? 0
      const bVal = b[field] ?? 0
      return (aVal > bVal ? 1 : -1) * order
    })

    return result
  })

  async function fetchTasks() {
    loading.value = true
    try {
      tasks.value = await fetchAllTasks()
    } finally {
      loading.value = false
    }
  }

  async function createTask(data: TaskFormData) {
    await dbCreateTask(data)
    await fetchTasks()
  }

  async function updateTask(id: number, data: TaskFormData) {
    await dbUpdateTask(id, data)
    await fetchTasks()
  }

  async function toggleComplete(id: number) {
    const task = tasks.value.find(t => t.id === id)
    if (!task) return
    await dbToggleComplete(id, task.completed === 0 ? 1 : 0)
    await fetchTasks()
  }

  async function deleteTask(id: number) {
    await dbDeleteTask(id)
    await fetchTasks()
  }

  return {
    tasks,
    loading,
    searchQuery,
    selectedTagIds,
    statusFilter,
    sortField,
    sortOrder,
    filteredTasks,
    fetchTasks,
    createTask,
    updateTask,
    toggleComplete,
    deleteTask,
  }
})