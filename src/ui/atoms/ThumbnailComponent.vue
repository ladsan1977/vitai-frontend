<template>
  <div :class="['relative overflow-hidden rounded-lg', sizeClass]" role="group">
    <img
      :src="src"
      :alt="alt"
      class="w-full h-full object-cover cursor-pointer"
      @click="onPreview"
    />
    <button
      v-if="removable"
      @click.stop="onRemove"
      type="button"
      class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-200"
      aria-label="Eliminar imagen"
    >
      ×
    </button>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps<{
  src: string
  alt?: string
  removable?: boolean
  size?: 'sm' | 'md'
}>()

const emit = defineEmits<{
  (e: 'remove'): void
  (e: 'preview'): void
}>()

const removable = props.removable ?? true

const sizeClass = computed(() => (props.size === 'sm' ? 'w-20 h-20' : 'w-24 h-24'))

function onRemove() {
  emit('remove')
}

function onPreview() {
  emit('preview')
}
</script>

<style scoped>
/* no custom styles beyond Tailwind utilities; keep for potential small tweaks */
</style>
