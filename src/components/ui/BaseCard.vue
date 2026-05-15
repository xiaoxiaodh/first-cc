<template>
  <div
    :class="[
      'rounded-2xl p-6 transition-all duration-200',
      variant === 'default' && 'bg-white/5 border border-white/10 backdrop-blur-sm',
      variant === 'elevated' && 'bg-apple-card border border-apple-border shadow-lg',
      variant === 'glass' && 'bg-white/5 backdrop-blur-md border border-white/10 shadow-xl',
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'default' | 'elevated' | 'glass'
}>(), {
  variant: 'default',
})
</script>