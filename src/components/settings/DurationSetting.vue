<template>
  <BaseCard class="p-6">
    <h3 class="text-sm font-medium text-white/60 mb-4">计时器设置</h3>
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-white">工作时长</p>
          <p class="text-xs text-white/40">每个番茄的专注时间</p>
        </div>
        <div class="flex items-center gap-2">
          <input
            type="number"
            v-model.number="settingsStore.workDuration"
            min="1"
            max="60"
            @change="save"
            class="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white text-center focus:outline-none focus:border-tomato/50"
          />
          <span class="text-sm text-white/40">分钟</span>
        </div>
      </div>
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-white">短休息时长</p>
          <p class="text-xs text-white/40">每个番茄之间的休息时间</p>
        </div>
        <div class="flex items-center gap-2">
          <input
            type="number"
            v-model.number="settingsStore.shortBreakDuration"
            min="1"
            max="30"
            @change="save"
            class="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white text-center focus:outline-none focus:border-tomato/50"
          />
          <span class="text-sm text-white/40">分钟</span>
        </div>
      </div>
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-white">长休息时长</p>
          <p class="text-xs text-white/40">完成一组后的长休息时间</p>
        </div>
        <div class="flex items-center gap-2">
          <input
            type="number"
            v-model.number="settingsStore.longBreakDuration"
            min="1"
            max="60"
            @change="save"
            class="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white text-center focus:outline-none focus:border-tomato/50"
          />
          <span class="text-sm text-white/40">分钟</span>
        </div>
      </div>
      <div class="flex items-center justify-between pt-2 border-t border-white/10">
        <div>
          <p class="text-sm text-white">长休息间隔</p>
          <p class="text-xs text-white/40">完成多少个番茄后进入长休息</p>
        </div>
        <div class="flex items-center gap-2">
          <input
            type="number"
            v-model.number="settingsStore.longBreakInterval"
            min="2"
            max="10"
            @change="save"
            class="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-white text-center focus:outline-none focus:border-tomato/50"
          />
          <span class="text-sm text-white/40">个</span>
        </div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { useSettingsStore } from '@/stores/settingsStore'
import BaseCard from '@/components/ui/BaseCard.vue'

const settingsStore = useSettingsStore()

function save() {
  settingsStore.saveAll()
}
</script>