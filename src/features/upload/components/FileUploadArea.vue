<script setup lang="ts">
import { ref, computed, onBeforeUnmount, watch } from 'vue'
import { useUpload } from '../composables/useUpload'
import CardComponent from '@/ui/atoms/CardComponent.vue'
import TypographyComponent from '@/ui/atoms/TypographyComponent.vue'
import ButtonComponent from '@/ui/atoms/ButtonComponent.vue'
import UploadZone from '@/ui/atoms/UploadZone.vue'
import FileList from '@/ui/atoms/FileList.vue'
import ImagePreviewModal from '@/ui/components/ImagePreviewModal.vue'

interface Props {
  accept?: string
  multiple?: boolean
  maxFiles?: number
}

const props = withDefaults(defineProps<Props>(), {
  accept: 'image/jpeg,image/png,image/webp',
  multiple: true,
  maxFiles: 5,
})

const emit = defineEmits<{
  'files-selected': [files: File[]]
}>()

// Use the upload composable for state management
const { files, error, handleFilesSelected, handleFileRemove, handleClearAll, clearError } =
  useUpload()

const previewIndex = ref<number | null>(null)
const objectUrls = ref<Map<string, string>>(new Map())

// Generate unique key for each file
function getFileKey(file: File, index: number): string {
  return `${file.name}_${file.size}_${file.lastModified}_${index}`
}

// Create and cache object URLs to prevent memory leaks
const previews = computed(() => {
  return files.value.map((file, index) => {
    const key = getFileKey(file, index)

    // Reuse existing URL if available
    if (!objectUrls.value.has(key)) {
      const url = URL.createObjectURL(file)
      objectUrls.value.set(key, url)
    }

    return {
      src: objectUrls.value.get(key)!,
      name: file.name,
    }
  })
})

function onFilesSelected(selected: File[]) {
  const success = handleFilesSelected(selected)
  if (success) {
    emit('files-selected', [...files.value])
  }
}

function onFilesCleared() {
  // Revoke all object URLs before clearing
  objectUrls.value.forEach((url) => URL.revokeObjectURL(url))
  objectUrls.value.clear()

  handleClearAll()
  previewIndex.value = null
  emit('files-selected', [])
}

function onRemoveFile(index: number) {
  // Get the file key before removal
  const file = files.value[index]
  if (file) {
    const key = getFileKey(file, index)
    const url = objectUrls.value.get(key)
    if (url) {
      URL.revokeObjectURL(url)
      objectUrls.value.delete(key)
    }
  }

  // Close preview if the removed file was being previewed
  if (previewIndex.value === index) {
    previewIndex.value = null
  } else if (previewIndex.value !== null && previewIndex.value > index) {
    // Adjust preview index if a file before it was removed
    previewIndex.value--
  }

  handleFileRemove(index)
  emit('files-selected', [...files.value])
}

function handlePreview(idx: number) {
  previewIndex.value = idx
}

function closePreview() {
  previewIndex.value = null
}

// Clean up object URLs when component unmounts
onBeforeUnmount(() => {
  objectUrls.value.forEach((url) => URL.revokeObjectURL(url))
  objectUrls.value.clear()
})

// Watch for external file list changes and clean up orphaned URLs
watch(
  () => files.value.length,
  (newLength, oldLength) => {
    // If files were removed externally, clean up orphaned URLs
    if (newLength < oldLength) {
      const currentKeys = new Set(files.value.map((file, index) => getFileKey(file, index)))
      objectUrls.value.forEach((url, key) => {
        if (!currentKeys.has(key)) {
          URL.revokeObjectURL(url)
          objectUrls.value.delete(key)
        }
      })
    }
  },
)
</script>

<template>
  <div class="w-full">
    <!-- Error Display -->
    <div v-if="error" class="mb-4">
      <CardComponent variant="bordered" padding="sm" class="border-red-300 bg-red-50">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <TypographyComponent variant="body" color="error">
              {{ error }}
            </TypographyComponent>
          </div>
          <ButtonComponent
            variant="ghost"
            size="sm"
            @click="clearError"
            aria-label="Cerrar mensaje de error"
          >
            ✕
          </ButtonComponent>
        </div>
      </CardComponent>
    </div>

    <!-- Upload Zone -->
    <UploadZone
      :maxFiles="props.maxFiles"
      :accept="props.accept"
      :disabled="false"
      :files="files"
      hint="Tabla nutricional, lista de ingredientes o fotos del envase"
      aria-label="Área de carga de archivos"
      @select="onFilesSelected"
      @clear="onFilesCleared"
      class="mb-4"
    />

    <!-- File List -->
    <FileList
      v-if="files.length > 0"
      :files="files"
      :maxFiles="props.maxFiles"
      size="md"
      @remove="onRemoveFile"
      @clear="onFilesCleared"
      @preview="handlePreview"
    />

    <ImagePreviewModal
      v-if="previewIndex !== null && files[previewIndex]"
      :isOpen="previewIndex !== null"
      :imageSrc="previews[previewIndex]?.src"
      :imageAlt="previews[previewIndex]?.name"
      :imageIndex="previewIndex"
      :totalImages="previews.length"
      @close="closePreview"
    />
  </div>
</template>

<style scoped>
/* Mobile-first responsive adjustments handled via Tailwind classes */
</style>
