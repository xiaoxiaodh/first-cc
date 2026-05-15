<template>
  <div v-if="!initialized" class="flex items-center justify-center h-screen">
    <div class="animate-pulse text-tomato">
      <svg class="w-12 h-12" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="45" />
      </svg>
    </div>
  </div>
  <AppLayout v-else />
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AppLayout from './components/layout/AppLayout.vue'
import { initDatabase } from './database'
import { useSettingsStore } from './stores/settingsStore'

const initialized = ref(false)

onMounted(async () => {
  try {
    await initDatabase()
    const settingsStore = useSettingsStore()
    await settingsStore.loadSettings()
    initialized.value = true
  } catch (e) {
    console.error('App initialization failed:', e)
    initialized.value = true
  }
})
</script>