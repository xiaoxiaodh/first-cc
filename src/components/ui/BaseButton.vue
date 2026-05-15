<template>
  <button
    :type="type"
    :class="[
      'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200',
      sizeClasses[size],
      variantClasses[variant],
      { 'opacity-50 cursor-not-allowed': disabled || loading }
    ]"
    :disabled="disabled || loading"
    @click="$emit('click')"
  >
    <span v-if="loading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
    <slot />
  </button>
</template>

<script setup lang="ts">
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

withDefaults(defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
})

defineEmits<{
  (e: 'click'): void
}>()

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-tomato hover:bg-tomato/90 text-white rounded-xl shadow-sm',
  secondary: 'bg-white/10 hover:bg-white/15 text-white rounded-xl',
  ghost: 'text-white/60 hover:text-white hover:bg-white/5 rounded-xl',
  danger: 'bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}
</script>