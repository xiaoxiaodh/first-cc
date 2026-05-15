<template>
  <div class="text-center py-16">
    <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
      <component :is="icon" class="w-10 h-10 text-white/20" />
    </div>
    <p class="text-white/40 text-sm">{{ message }}</p>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

const props = defineProps<{
  icon: Component
  message: string
}>()
</script>