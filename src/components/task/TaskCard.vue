<template>
  <div class="group relative bg-apple-card border border-apple-border rounded-xl p-4 hover:border-white/20 transition-all duration-200">
    <!-- Left color bar -->
    <div class="absolute left-0 top-3 bottom-3 w-1 rounded-r-full" :style="{ backgroundColor: tagColor }"></div>

    <div class="flex items-start gap-3 pl-3">
      <!-- Checkbox -->
      <div class="pt-0.5">
        <button
          @click="$emit('toggle')"
          :class="[
            'w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors',
            task.completed
              ? 'bg-mint border-mint'
              : 'border-white/20 hover:border-white/40'
          ]"
        >
          <Check v-if="task.completed" class="w-3 h-3 text-white" />
        </button>
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <p :class="['text-sm font-medium truncate', task.completed ? 'text-white/30 line-through' : 'text-white']">
          {{ task.title }}
        </p>
        <div class="flex items-center gap-2 mt-1.5 flex-wrap">
          <TagBadge v-if="tag" :name="tag.name" :color="tag.color" />
          <span v-if="task.pomodoros > 0" class="text-xs text-white/40">
            {{ task.pomodoros }}个番茄
          </span>
          <span v-if="task.due_date" class="text-xs text-white/40">
            截止 {{ formatDate(task.due_date) }}
          </span>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          @click="$emit('edit')"
          class="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
        >
          <Pencil class="w-4 h-4" />
        </button>
        <button
          @click="showConfirm = true"
          class="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <Trash2 class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Confirm delete -->
    <div v-if="showConfirm" class="absolute inset-0 bg-apple-card/95 rounded-xl flex items-center justify-center gap-2 z-10">
      <span class="text-sm text-white/70">确认删除？</span>
      <button @click="$emit('delete'); showConfirm = false" class="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30">
        删除
      </button>
      <button @click="showConfirm = false" class="px-3 py-1 text-white/50 text-sm hover:text-white">
        取消
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Check, Pencil, Trash2 } from 'lucide-vue-next'
import type { Task } from '@/types/task'
import TagBadge from './TagBadge.vue'
import { formatDate } from '@/utils/timeFormat'

defineProps<{
  task: Task
  tagColor: string
  tag: { name: string; color: string } | null
}>()

const showConfirm = ref(false)

defineEmits<{
  (e: 'toggle'): void
  (e: 'edit'): void
  (e: 'delete'): void
}>()
</script>