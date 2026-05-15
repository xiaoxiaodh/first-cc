<template>
  <BaseModal v-model="isOpen" title="管理标签">
    <div class="mt-4 space-y-2 max-h-60 overflow-y-auto">
      <div
        v-for="tag in tagStore.tags"
        :key="tag.id"
        class="flex items-center gap-3 p-3 bg-white/5 rounded-xl"
      >
        <div class="w-4 h-4 rounded-full" :style="{ backgroundColor: tag.color }"></div>
        <span class="text-sm text-white flex-1">{{ tag.name }}</span>
        <div class="flex items-center gap-2">
          <div class="flex items-center gap-1">
            <div
              v-for="color in presetColors"
              :key="color"
              @click="updateTagColor(tag.id, color)"
              :class="[
                'w-4 h-4 rounded-full cursor-pointer transition-all',
                tag.color === color ? 'ring-2 ring-white' : 'hover:scale-110'
              ]"
              :style="{ backgroundColor: color }"
            />
          </div>
          <button
            @click="tagStore.removeTag(tag.id)"
            class="p-1 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <Trash2 class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Create new tag -->
      <div class="p-3 bg-white/5 rounded-xl space-y-2">
        <BaseInput v-model="newTagName" placeholder="输入新标签名称" />
        <div class="flex items-center gap-2">
          <div
            v-for="color in presetColors"
            :key="color"
            @click="newTagColor = color"
            :class="[
              'w-6 h-6 rounded-full cursor-pointer transition-all',
              newTagColor === color ? 'ring-2 ring-white scale-110' : 'hover:scale-110'
            ]"
            :style="{ backgroundColor: color }"
          />
        </div>
        <BaseButton variant="primary" size="sm" @click="createTag" :disabled="!newTagName.trim()">
          添加标签
        </BaseButton>
      </div>
    </div>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Trash2 } from 'lucide-vue-next'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useTagStore } from '@/stores/tagStore'
import { TAG_PRESET_COLORS } from '@/types/task'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const tagStore = useTagStore()
const newTagName = ref('')
const newTagColor = ref(TAG_PRESET_COLORS[0])
const presetColors = TAG_PRESET_COLORS

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

async function createTag() {
  if (!newTagName.value.trim()) return
  await tagStore.addTag(newTagName.value.trim(), newTagColor.value)
  newTagName.value = ''
}

async function updateTagColor(id: number, color: string) {
  await tagStore.updateTag(id, color)
}
</script>