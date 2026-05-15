<template>
  <header class="h-14 flex items-center justify-between px-6 border-b border-apple-border bg-apple-bg/80 backdrop-blur-sm">
    <h1 class="text-sm font-medium text-white/60">
      {{ pageTitle }}
    </h1>
    <div class="flex items-center gap-3">
      <button
        @click="toggleTheme"
        class="p-2 rounded-xl text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors"
        title="切换主题"
      >
        <Sun v-if="isDark" class="w-4 h-4" />
        <Moon v-else class="w-4 h-4" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Sun, Moon } from 'lucide-vue-next'
import { useSettingsStore } from '@/stores/settingsStore'
import { storeToRefs } from 'pinia'

const route = useRoute()
const settingsStore = useSettingsStore()
const { theme } = storeToRefs(settingsStore)

const pageTitle = computed(() => {
  if (route.meta?.title) return route.meta.title
  return '番茄钟'
})

const isDark = computed(() => theme.value === 'dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  settingsStore.saveAll()
}
</script>