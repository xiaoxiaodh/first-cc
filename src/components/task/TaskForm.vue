<template>
  <BaseModal v-model="isOpen" :title="isEdit ? '编辑任务' : '新建任务'">
    <form @submit.prevent="handleSubmit" class="mt-4 space-y-4">
      <BaseInput
        v-model="form.title"
        label="任务标题"
        placeholder="输入任务标题"
        required
        :maxlength="100"
      />
      <BaseInput
        v-model="form.description"
        label="任务描述"
        type="textarea"
        placeholder="输入任务描述（可选）"
        :maxlength="500"
      />

      <!-- Tag Selection -->
      <div>
        <label class="text-sm font-medium text-white/60 mb-1.5 block">标签</label>
        <div class="flex items-center gap-2 flex-wrap mb-2">
          <div
            v-for="tag in tagStore.tags"
            :key="tag.id"
            @click="form.tag_id = tag.id"
            :class="[
              'px-3 py-1 rounded-lg text-xs cursor-pointer transition-colors',
              form.tag_id === tag.id
                ? 'text-white'
                : 'text-white/50 hover:text-white/70'
            ]"
            :style="form.tag_id === tag.id ? { backgroundColor: tag.color } : {}"
          >
            {{ tag.name }}
          </div>
          <button
            type="button"
            @click="showNewTag = true"
            class="px-3 py-1 rounded-lg text-xs text-tomato hover:bg-tomato/10 transition-colors"
          >
            + 新建标签
          </button>
        </div>
      </div>

      <!-- New Tag Inline -->
      <div v-if="showNewTag" class="p-3 bg-white/5 rounded-xl space-y-2">
        <BaseInput v-model="newTagName" label="标签名称" placeholder="输入标签名称" />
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
        <div class="flex gap-2">
          <BaseButton type="button" variant="ghost" size="sm" @click="showNewTag = false">取消</BaseButton>
          <BaseButton type="button" variant="primary" size="sm" @click="createNewTag">创建</BaseButton>
        </div>
      </div>

      <BaseInput
        v-model="dueDateValue"
        label="截止日期"
        type="date"
      />

      <div class="flex justify-end gap-3 pt-4 border-t border-white/10">
        <BaseButton type="button" variant="ghost" @click="close">取消</BaseButton>
        <BaseButton type="submit" variant="primary">保存</BaseButton>
      </div>
    </form>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useTagStore } from '@/stores/tagStore'
import type { TaskFormData } from '@/types/task'
import { TAG_PRESET_COLORS } from '@/types/task'

const props = defineProps<{
  modelValue: boolean
  isEdit: boolean
  initialData?: TaskFormData
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', data: TaskFormData): void
}>()

const tagStore = useTagStore()

const isOpen = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit('update:modelValue', val)
})

const defaultForm: TaskFormData = {
  title: '',
  description: '',
  tag_id: null,
  priority: 0,
  due_date: null,
}

const form = ref<TaskFormData>({ ...defaultForm })
const showNewTag = ref(false)

const dueDateValue = computed({
  get: () => form.value.due_date ?? '',
  set: (val: string) => { form.value.due_date = val || null }
})
const newTagName = ref('')
const newTagColor = ref(TAG_PRESET_COLORS[0])
const presetColors = TAG_PRESET_COLORS

watch(() => props.modelValue, (val) => {
  if (val) {
    form.value = props.initialData ? { ...props.initialData } : { ...defaultForm }
    showNewTag.value = false
  }
})

function close() {
  isOpen.value = false
}

function handleSubmit() {
  emit('submit', { ...form.value })
  close()
}

async function createNewTag() {
  if (!newTagName.value.trim()) return
  await tagStore.addTag(newTagName.value.trim(), newTagColor.value)
  const newTag = tagStore.tags[0]
  if (newTag) {
    form.value.tag_id = newTag.id
  }
  newTagName.value = ''
  showNewTag.value = false
}
</script>