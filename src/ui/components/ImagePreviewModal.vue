<script setup lang="ts">
import { watch, onMounted, onUnmounted, ref } from 'vue'
import TypographyComponent from '@/ui/atoms/TypographyComponent.vue'
const iconComponent = ref<unknown>(null)
import('@/ui/atoms/IconComponent.vue')
  .then((mod) => {
    iconComponent.value = mod.default
  })
  .catch(() => {})

const props = defineProps<{
  isOpen: boolean
  imageSrc: string
  imageAlt?: string
  imageIndex?: number
  totalImages?: number
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'next'): void
  (e: 'prev'): void
}>()

// Focus trap
const modalRef = ref<HTMLElement | null>(null)

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

// Prevenir scroll del body cuando modal está abierto
watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => {
        modalRef.value?.focus()
      }, 10)
    } else {
      document.body.style.overflow = ''
    }
  },
)

onMounted(() => {
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape)
  document.body.style.overflow = ''
})

const closeModal = () => {
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="image-preview-title"
        tabindex="-1"
        @keydown.tab.prevent
      >
        <!-- Overlay -->
        <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="closeModal" />

        <!-- Modal Content -->
        <div
          class="relative z-10 max-w-[90vw] max-h-[90vh] flex flex-col items-center justify-center focus:outline-none"
          tabindex="0"
        >
          <!-- Close Button -->
          <button
            @click="closeModal"
            class="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
            aria-label="Cerrar preview"
            autofocus
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <!-- Image -->
          <img
            :src="imageSrc"
            :alt="imageAlt || 'Preview'"
            class="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
          />

          <!-- Optional: Image counter -->
          <TypographyComponent
            v-if="imageIndex !== undefined && totalImages"
            variant="caption"
            class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm"
          >
            {{ imageIndex + 1 }} / {{ totalImages }}
          </TypographyComponent>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .relative,
.modal-leave-active .relative {
  transition: transform 0.3s ease;
}

.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.9);
}
</style>
