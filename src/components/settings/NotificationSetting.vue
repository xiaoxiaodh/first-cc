<template>
  <BaseCard class="p-6">
    <h3 class="text-sm font-medium text-white/60 mb-4">通知设置</h3>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-white">桌面通知</p>
          <p class="text-xs text-white/40">计时结束时发送系统通知</p>
        </div>
        <BaseToggle v-model="settingsStore.notificationEnabled" label="桌面通知" />
      </div>
      <div class="p-3 bg-white/5 rounded-xl">
        <p class="text-xs text-white/40">通知预览</p>
        <p class="text-sm text-white/60 mt-1">番茄完成！专注时段结束，休息一下吧</p>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { useSettingsStore } from '@/stores/settingsStore'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseToggle from '@/components/ui/BaseToggle.vue'

const settingsStore = useSettingsStore()
</script>