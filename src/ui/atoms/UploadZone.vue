<script lang="ts" setup>
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    maxFiles?: number
    accept?: string
    disabled?: boolean
    hint?: string
    ariaLabel?: string
    files?: File[]
  }>(),
  {
    maxFiles: 5,
    accept: 'image/*',
    disabled: false,
    hint: '',
    files: () => [],
  }
)

const emit = defineEmits<{
  (e: 'update:files', files: File[]): void
  (e: 'select', files: File[]): void
  (e: 'clear'): void
}>()

const fileInput = ref<HTMLInputElement | null>(null)
const dragover = ref(false)

function onSelectClick() {
  if (props.disabled) return
  fileInput.value?.click()
}

function onInputChange(e: Event) {
  if (props.disabled) return
  const target = e.target as HTMLInputElement
  const selected = Array.from(target.files ?? [])

  // Emit selected files to parent (parent handles validation and state)
  emit('select', selected)

  // reset input so same file can be selected again if needed
  target.value = ''
}

function onDragEnter() {
  if (!props.disabled) dragover.value = true
}

function onDragOver() {
  if (!props.disabled) dragover.value = true
}

function onDragLeave() {
  dragover.value = false
}

function onDrop(e: DragEvent) {
  if (props.disabled) return
  dragover.value = false
  const dt = e.dataTransfer
  if (!dt) return

  const dropped = Array.from(dt.files ?? []).filter((f) => f.type.startsWith('image/'))

  // Emit dropped files to parent (parent handles validation and state)
  emit('select', dropped)
}

function clear() {
  emit('clear')
}
</script>

<template>
  <div
    :class="[
      'file-upload-area border-2 border-dashed rounded-2xl p-6 text-center transition cursor-pointer',
      dragover
        ? 'border-teal-400 bg-teal-50'
        : 'border-teal-300 bg-gradient-to-br from-teal-50 to-white',
    ]"
    tabindex="0"
    role="button"
    :aria-label="ariaLabel || `Upload zone (max ${maxFiles} files)`"
    :aria-disabled="disabled ? 'true' : 'false'"
    @click="onSelectClick"
    @keydown.enter.prevent="onSelectClick"
    @keydown.space.prevent="onSelectClick"
    @dragenter.prevent="onDragEnter"
    @dragover.prevent="onDragOver"
    @dragleave.prevent="onDragLeave"
    @drop.prevent="onDrop"
  >
    <input
      ref="fileInput"
      class="hidden"
      type="file"
      :accept="accept"
      :multiple="true"
      @change="onInputChange"
      :disabled="disabled"
      aria-hidden="true"
    />

    <div class="flex flex-col items-center">
      <i class="fas fa-cloud-upload-alt text-4xl text-teal-500 mb-3" aria-hidden="true"></i>
      <h3 class="text-lg font-medium text-gray-700">
        Arrastra o selecciona hasta {{ maxFiles }} imágenes
      </h3>
      <p class="text-sm text-gray-500 mt-1" v-if="hint">{{ hint }}</p>

      <div class="mt-4 flex gap-3">
        <button
          type="button"
          class="focus-ring bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded-full inline-flex items-center"
          @click.stop.prevent="onSelectClick"
          :disabled="disabled"
        >
          <i class="fas fa-folder-open mr-2" aria-hidden="true"></i>
          Seleccionar
        </button>

        <button
          v-if="files.length > 0"
          type="button"
          class="focus-ring bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-medium py-2 px-3 rounded-full"
          @click.stop.prevent="clear"
        >
          Limpiar
        </button>
      </div>
    </div>

    <p class="sr-only" v-if="files.length">Files selected: {{ files.length }}</p>
  </div>
</template>

<style scoped>
/* small visual helper to match mockup behavior */
.file-upload-area:focus {
  outline: 3px solid rgba(14, 165, 164, 0.14);
  outline-offset: 2px;
}
</style>
