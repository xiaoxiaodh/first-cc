<template>
  <Listbox :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)">
    <div class="relative">
      <ListboxButton
        :class="[
          'relative w-full text-left px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white',
          'focus:outline-none focus:border-tomato/50 focus:ring-1 focus:ring-tomato/30',
          'transition-all duration-200'
        ]"
      >
        <span class="block truncate">{{ selectedLabel }}</span>
        <ChevronDown class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
      </ListboxButton>
      <Transition
        enter="transition duration-200 ease-out"
        enter-from="opacity-0 -translate-y-1"
        enter-to="opacity-100 translate-y-0"
        leave="transition duration-150 ease-in"
        leave-from="opacity-100 translate-y-0"
        leave-to="opacity-0 -translate-y-1"
      >
        <ListboxOptions
          class="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-xl bg-apple-card border border-apple-border py-1 shadow-xl text-sm focus:outline-none"
        >
          <ListboxOption
            v-for="option in options"
            :key="option.value"
            :value="option.value"
            v-slot="{ active, selected }"
          >
            <li
              :class="[
                'relative cursor-pointer select-none py-2 pl-3 pr-9',
                active ? 'bg-tomato/10 text-tomato' : 'text-white/70'
              ]"
            >
              <span :class="['block truncate', selected && 'font-medium']">
                {{ option.label }}
              </span>
              <span v-if="selected" class="absolute inset-y-0 right-0 flex items-center pr-3 text-tomato">
                <Check class="w-4 h-4" />
              </span>
            </li>
          </ListboxOption>
        </ListboxOptions>
      </Transition>
    </div>
  </Listbox>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/vue'
import { ChevronDown, Check } from 'lucide-vue-next'

interface SelectOption {
  value: string | number
  label: string
}

const props = defineProps<{
  modelValue: string | number
  options: SelectOption[]
  label?: string
}>()

defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const selectedLabel = computed(() => {
  const option = props.options.find(o => o.value === props.modelValue)
  return option?.label ?? ''
})
</script>