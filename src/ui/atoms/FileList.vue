<template>
  <div>
    <div v-if="previews.length === 0" class="text-sm text-gray-500">
      No hay archivos seleccionados.
    </div>

    <div v-else class="flex gap-3 items-start overflow-x-auto pb-2">
      <Thumbnail
        v-for="(p, i) in previews"
        :key="p.id"
        :src="p.src"
        :alt="p.name"
        :size="size"
        :removable="true"
        @remove="onRemove(i)"
      />
    </div>

    <div class="mt-3 flex items-center gap-3">
      <div class="text-sm text-gray-600">{{ previews.length }} / {{ maxFiles }}</div>
      <div class="flex-1"></div>
      <button
        v-if="previews.length > 0"
        type="button"
        class="focus-ring bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-medium py-1 px-3 rounded-full text-sm"
        @click="onClear"
      >
        Limpiar
      </button>
    </div>
  </div>
</template>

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

function onClear() {
  emit('clear')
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

<style scoped>
/* Intentionally minimal: layout handled by Tailwind */
</style>
