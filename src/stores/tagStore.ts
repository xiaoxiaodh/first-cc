import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Tag } from '@/types/task'
import { fetchAllTags, createTag, updateTagColor, deleteTag as dbDeleteTag } from '@/database/tagQueries'

export const useTagStore = defineStore('tag', () => {
  const tags = ref<Tag[]>([])
  const loading = ref(false)

  const tagOptions = computed(() => [
    { value: null as number | null, label: '无标签' },
    ...tags.value.map(t => ({ value: t.id, label: t.name })),
  ])

  async function loadTags() {
    loading.value = true
    try {
      tags.value = await fetchAllTags()
    } finally {
      loading.value = false
    }
  }

  async function addTag(name: string, color: string) {
    await createTag(name, color)
    await loadTags()
  }

  async function updateTag(id: number, color: string) {
    await updateTagColor(id, color)
    await loadTags()
  }

  async function removeTag(id: number) {
    await dbDeleteTag(id)
    await loadTags()
  }

  return {
    tags,
    loading,
    tagOptions,
    loadTags,
    addTag,
    updateTag,
    removeTag,
  }
})