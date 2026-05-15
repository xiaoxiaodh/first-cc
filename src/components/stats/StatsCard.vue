<template>
  <BaseCard class="p-6">
    <div class="flex items-center gap-4">
      <div
        class="w-12 h-12 rounded-2xl flex items-center justify-center"
        :style="{ backgroundColor: color + '20', color }"
      >
        <component :is="icon" class="w-6 h-6" />
      </div>
      <div>
        <p class="text-3xl font-bold text-white">{{ value }}</p>
        <p class="text-sm text-white/50 mt-0.5">{{ label }}</p>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseCard from '@/components/ui/BaseCard.vue'
import type { Component } from 'vue'

defineProps<{
  value: string | number
  label: string
  icon: Component
  color: string
}>()
</script>