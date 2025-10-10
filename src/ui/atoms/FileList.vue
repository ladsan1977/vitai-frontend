<script lang="ts" setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import Thumbnail from './ThumbnailComponent.vue'

type Preview = { id: string; src: string; name: string }

const props = defineProps<{
  files?: File[]
  size?: 'sm' | 'md'
  maxFiles?: number
}>()

const emit = defineEmits<{
  (e: 'remove', index: number): void
  (e: 'clear'): void
  (e: 'preview', index: number): void
}>()

const size = props.size ?? 'md'
const maxFiles = props.maxFiles ?? 5

const previews = ref<Preview[]>([])
const readers: FileReader[] = []

function makeId(file: File, idx: number) {
  return `${file.name.replace(/\s+/g, '_')}_${file.size}_${idx}`
}

function buildPreviews(list: File[]) {
  // revoke previous object URLs if any
  previews.value.forEach((p) => {
    // nothing to revoke since we use data URLs, but kept for future changes
  })
  previews.value = []
  // generate data URLs
  list.forEach((f, i) => {
    const reader = new FileReader()
    readers.push(reader)
    reader.onload = (ev) => {
      const src = ev.target?.result as string
      previews.value.push({ id: makeId(f, i), src, name: f.name })
    }
    reader.readAsDataURL(f)
  })
}

watch(
  () => props.files,
  (next) => {
    const arr = next ?? []
    buildPreviews(arr)
  },
  { immediate: true },
)

function onRemove(i: number) {
  emit('remove', i)
}

function onPreview(i: number) {
  emit('preview', i)
}

onBeforeUnmount(() => {
  // abort any ongoing readers
  readers.forEach((r) => {
    try {
      r.abort()
    } catch {}
  })
})
</script>

<template>
  <div v-if="previews.length > 0" class="mt-6 p-4 bg-white border-t border-gray-100 rounded-b-xl">
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center gap-2">
        <i class="fas fa-images text-lg text-teal-800"></i>
        <span class="font-semibold text-teal-800 text-lg">Imágenes seleccionadas</span>
      </div>
      <span class="text-sm text-gray-600">{{ previews.length }} / {{ maxFiles }}</span>
    </div>
    <div class="flex gap-3 items-start overflow-x-auto pb-2">
      <Thumbnail
        v-for="(p, i) in previews"
        :key="p.id"
        :src="p.src"
        :alt="p.name"
        :size="size"
        :removable="true"
        @remove="onRemove(i)"
        @preview="onPreview(i)"
      />
    </div>
  </div>
</template>

<style scoped>
/* Intentionally minimal: layout handled by Tailwind */
</style>
