<template>
  <BaseCard class="p-6">
    <h3 class="text-sm font-medium text-white/60 mb-4">外观设置</h3>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-white">主题模式</p>
          <p class="text-xs text-white/40">切换深色/浅色模式</p>
        </div>
        <div class="flex items-center gap-2 bg-white/5 rounded-xl p-1">
          <button
            @click="settingsStore.theme = 'dark'"
            :class="[
              'px-3 py-1.5 rounded-lg text-sm transition-colors',
              settingsStore.theme === 'dark' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'
            ]"
          >
            深色
          </button>
          <button
            @click="settingsStore.theme = 'light'"
            :class="[
              'px-3 py-1.5 rounded-lg text-sm transition-colors',
              settingsStore.theme === 'light' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'
            ]"
          >
            浅色
          </button>
        </div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { useSettingsStore } from '@/stores/settingsStore'
import BaseCard from '@/components/ui/BaseCard.vue'

const settingsStore = useSettingsStore()
</script>