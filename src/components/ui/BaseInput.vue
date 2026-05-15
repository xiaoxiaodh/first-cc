<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-sm font-medium text-white/60">
      {{ label }}
      <span v-if="required" class="text-tomato">*</span>
    </label>
    <input
      v-if="type === 'text' || type === 'number' || type === 'date' || type === 'time'"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :min="min"
      :max="max"
      :disabled="disabled"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :class="[
        'w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30',
        'focus:outline-none focus:border-tomato/50 focus:ring-1 focus:ring-tomato/30',
        'transition-all duration-200',
        disabled && 'opacity-50 cursor-not-allowed'
      ]"
    />
    <textarea
      v-else-if="type === 'textarea'"
      :value="modelValue"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :rows="rows"
      :disabled="disabled"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      :class="[
        'w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 resize-none',
        'focus:outline-none focus:border-tomato/50 focus:ring-1 focus:ring-tomato/30',
        'transition-all duration-200',
        disabled && 'opacity-50 cursor-not-allowed'
      ]"
    />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  modelValue: string
  label?: string
  placeholder?: string
  type?: 'text' | 'textarea' | 'number' | 'date' | 'time'
  required?: boolean
  maxlength?: number
  min?: number
  max?: number
  rows?: number
  disabled?: boolean
}>(), {
  type: 'text',
  required: false,
  rows: 4,
  disabled: false,
})

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>