<template>
  <div class="fixed bottom-4 right-4 z-50 animate-fade-in">
    <div class="px-4 py-3 bg-apple-card border border-apple-border rounded-xl shadow-xl flex items-center gap-3">
      <CheckCircle class="w-5 h-5 text-mint" />
      <span class="text-sm text-white">{{ message }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { CheckCircle } from 'lucide-vue-next'

const props = defineProps<{
  message: string
  duration?: number
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

onMounted(() => {
  const timeout = setTimeout(() => {
    emit('close')
  }, props.duration ?? 3000)
  return () => clearTimeout(timeout)
})
</script>