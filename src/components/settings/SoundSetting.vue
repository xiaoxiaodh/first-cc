<template>
  <BaseCard class="p-6">
    <h3 class="text-sm font-medium text-white/60 mb-4">声音设置</h3>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-white">提示音</p>
          <p class="text-xs text-white/40">计时结束时播放提示音</p>
        </div>
        <BaseToggle v-model="settingsStore.soundEnabled" label="提示音" />
      </div>
      <div v-if="settingsStore.soundEnabled" class="space-y-3 pt-3 border-t border-white/10">
        <div class="flex items-center gap-4">
          <span class="text-sm text-white/60 w-16">音量</span>
          <input
            type="range"
            v-model.number="settingsStore.soundVolume"
            min="0"
            max="100"
            @change="settingsStore.saveAll()"
            class="flex-1 h-1 bg-white/10 rounded-full appearance-none accent-tomato"
          />
          <span class="text-sm text-white/40 w-10 text-right">{{ settingsStore.soundVolume }}%</span>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-sm text-white/60 w-16">音效</span>
          <select
            v-model="settingsStore.soundType"
            @change="settingsStore.saveAll()"
            class="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-tomato/50"
          >
            <option value="cheerful">轻快</option>
            <option value="gentle">柔和</option>
            <option value="standard">标准</option>
          </select>
        </div>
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