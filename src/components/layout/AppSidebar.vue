<template>
  <nav class="w-16 flex flex-col items-center py-4 bg-apple-card border-r border-apple-border">
    <div class="w-10 h-10 rounded-xl bg-tomato flex items-center justify-center mb-8">
      <Timer class="w-5 h-5 text-white" />
    </div>

    <div class="flex flex-col gap-2 flex-1">
      <router-link
        v-for="route in navRoutes"
        :key="route.path"
        :to="route.path"
        :class="[
          'w-10 h-10 rounded-xl flex items-center justify-center transition-colors',
          currentPath === route.path
            ? 'bg-tomato/20 text-tomato'
            : 'text-white/40 hover:text-white/70 hover:bg-white/5'
        ]"
        :title="route.meta?.title"
      >
        <component :is="getIcon(route.meta?.icon)" class="w-5 h-5" />
      </router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Timer, ListTodo, BarChart3, Settings } from 'lucide-vue-next'

const route = useRoute()
const currentPath = computed(() => route.path)

const navRoutes = [
  { path: '/timer', meta: { title: '番茄计时', icon: 'Timer' } },
  { path: '/tasks', meta: { title: '任务列表', icon: 'ListTodo' } },
  { path: '/stats', meta: { title: '数据统计', icon: 'BarChart3' } },
  { path: '/settings', meta: { title: '设置', icon: 'Settings' } },
]

function getIcon(name?: string) {
  switch (name) {
    case 'Timer': return Timer
    case 'ListTodo': return ListTodo
    case 'BarChart3': return BarChart3
    case 'Settings': return Settings
    default: return Timer
  }
}
</script>