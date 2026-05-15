<template>
  <div class="flex items-center gap-1.5">
    <div class="w-2 h-2 rounded-full" :style="{ backgroundColor: color }"></div>
    <span class="text-xs text-white/60">{{ name }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  name: string
  color: string
}>()
</script>