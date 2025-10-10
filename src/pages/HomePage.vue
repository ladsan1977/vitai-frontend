<script setup lang="ts">
import { ref, onUnmounted, computed } from 'vue'
import AppHeader from '@/ui/components/AppHeader.vue'
import TypographyComponent from '@/ui/atoms/TypographyComponent.vue'
import CardComponent from '@/ui/atoms/CardComponent.vue'
import ButtonComponent from '@/ui/atoms/ButtonComponent.vue'
import FileUploadArea from '@/features/upload/components/FileUploadArea.vue'
import FeatureTipsGrid from '@/ui/components/FeatureTipsGrid.vue'
import { useUploadStore } from '@/features/upload/stores/uploadStore'

// State Management
type AppState = 'upload' | 'processing' | 'results'
const currentState = ref<AppState>('upload')

// Usar el store directamente para acceder al estado reactivo
const uploadStore = useUploadStore()
const hasFiles = computed(() => {
  return uploadStore.hasFiles
})

// Processing simulation
const processingSteps = [
  'Extrayendo información nutricional...',
  'Analizando ingredientes...',
  'Evaluando aditivos y conservantes...',
  'Calculando puntuaciones...',
  'Generando recomendaciones...',
]
const currentProcessingStep = ref(0)
let processingInterval: number | undefined

// State transition methods
const startProcessing = () => {
  currentState.value = 'processing'
  currentProcessingStep.value = 0

  // Simulate step-by-step processing
  processingInterval = window.setInterval(() => {
    if (currentProcessingStep.value < processingSteps.length - 1) {
      currentProcessingStep.value++
    } else {
      // Processing complete, show results
      showResults()
    }
  }, 600) // Each step takes 600ms

  // Total processing time: 3 seconds
  setTimeout(() => {
    showResults()
  }, 3000)
}

const showResults = () => {
  if (processingInterval) {
    clearInterval(processingInterval)
    processingInterval = undefined
  }
  currentState.value = 'results'
}

const resetToUpload = () => {
  currentState.value = 'upload'
  currentProcessingStep.value = 0
}

// Handle navigation events from header (for future implementation)
const handleNavigation = (destination: string) => {
  console.log('Navigation to:', destination)
  // Future: implement navigation logic
}

// Cleanup on unmount
onUnmounted(() => {
  if (processingInterval) {
    clearInterval(processingInterval)
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Using the reusable AppHeader component -->
    <AppHeader
      :show-analysis-counter="true"
      :current-analyses="3"
      :max-analyses="5"
      @navigate="handleNavigation"
    />

    <main class="container mx-auto px-6 py-12">
      <!-- Estado Upload -->
      <Transition name="slide">
        <div v-if="currentState === 'upload'" key="upload" class="max-w-4xl mx-auto">
          <!-- Hero Section -->
          <section class="text-center mb-12">
            <TypographyComponent as="h1" variant="display" color="primary" class="mb-4">
              Analiza tus productos al instante
            </TypographyComponent>
            <TypographyComponent variant="subtitle" color="muted" class="mb-8 max-w-2xl mx-auto">
              VitAI utiliza inteligencia artificial para evaluar productos alimenticios y
              proporcionar información nutricional personalizada para tu salud
            </TypographyComponent>
          </section>

          <!-- Upload Zone Replaced with FileUploadArea -->
          <CardComponent variant="elevated" padding="lg" class="mb-12">
            <FileUploadArea :maxFiles="5" accept="image/jpeg,image/png,image/webp" />
            <div class="text-center mt-6">
              <ButtonComponent
                variant="primary"
                size="lg"
                :disabled="!hasFiles"
                @click="startProcessing"
              >
                Analizar Producto
              </ButtonComponent>
            </div>
          </CardComponent>

          <!-- Feature Cards Grid -->
          <FeatureTipsGrid />

          <!-- Development Link -->
          <div class="text-center mt-12">
            <router-link to="/showcase" class="text-sm text-gray-500 hover:text-gray-700 underline">
              Ver Componentes UI (Desarrollo)
            </router-link>
          </div>
        </div>
      </Transition>

      <!-- Estado Processing -->
      <Transition name="slide">
        <div v-if="currentState === 'processing'" key="processing" class="max-w-2xl mx-auto">
          <CardComponent variant="elevated" padding="lg">
            <div class="text-center py-8">
              <!-- Animated Processing Icon -->
              <div class="mb-6">
                <div
                  class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal-100 animate-pulse"
                >
                  <svg class="w-10 h-10 text-teal-600 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                </div>
              </div>

              <TypographyComponent variant="title" color="primary" class="mb-4">
                Analizando tu producto...
              </TypographyComponent>

              <!-- Progress Messages -->
              <div class="space-y-3 mb-8">
                <div
                  v-for="(step, index) in processingSteps"
                  :key="index"
                  class="flex items-center justify-center gap-2"
                  :class="{
                    'opacity-100': index <= currentProcessingStep,
                    'opacity-40': index > currentProcessingStep,
                  }"
                >
                  <svg
                    v-if="index < currentProcessingStep"
                    class="w-5 h-5 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <svg
                    v-else-if="index === currentProcessingStep"
                    class="w-5 h-5 text-teal-600 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <svg v-else class="w-5 h-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <TypographyComponent
                    variant="body"
                    :color="index <= currentProcessingStep ? 'default' : 'muted'"
                  >
                    {{ step }}
                  </TypographyComponent>
                </div>
              </div>

              <!-- Cancel Button (prepared but not functional) -->
              <ButtonComponent variant="ghost" size="md" :disabled="true">
                Cancelar análisis
              </ButtonComponent>
            </div>
          </CardComponent>
        </div>
      </Transition>

      <!-- Estado Results -->
      <Transition name="slide">
        <div v-if="currentState === 'results'" key="results" class="max-w-4xl mx-auto">
          <!-- Results Header -->
          <div class="text-center mb-8">
            <TypographyComponent variant="display" color="success" class="mb-2">
              ¡Análisis Completado!
            </TypographyComponent>
            <TypographyComponent variant="subtitle" color="muted">
              Aquí están los resultados para tu producto
            </TypographyComponent>
          </div>

          <!-- TODO: Replace with AnalysisResults component -->
          <!-- Mock Product Info -->
          <CardComponent variant="elevated" padding="lg" class="mb-6">
            <div class="flex items-center gap-6">
              <div class="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                <svg
                  class="w-12 h-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <TypographyComponent variant="title" class="mb-1">
                  Pan de Molde de Maíz
                </TypographyComponent>
                <TypographyComponent variant="body" color="muted">
                  Producto analizado • 350g
                </TypographyComponent>
              </div>
            </div>
          </CardComponent>

          <!-- Mock Score Cards -->
          <div class="grid md:grid-cols-3 gap-4 mb-8">
            <CardComponent variant="bordered" padding="md">
              <div class="text-center">
                <div class="mb-2">
                  <span class="text-3xl font-bold text-green-600">9</span>
                  <span class="text-xl text-gray-500">/10</span>
                </div>
                <TypographyComponent variant="subtitle" class="mb-1">
                  Apto para Celíacos
                </TypographyComponent>
                <TypographyComponent variant="caption" color="success">
                  Excelente opción
                </TypographyComponent>
              </div>
            </CardComponent>

            <CardComponent variant="bordered" padding="md">
              <div class="text-center">
                <div class="mb-2">
                  <span class="text-3xl font-bold text-yellow-600">8</span>
                  <span class="text-xl text-gray-500">/10</span>
                </div>
                <TypographyComponent variant="subtitle" class="mb-1">
                  Apto para Diabéticos
                </TypographyComponent>
                <TypographyComponent variant="caption" color="warning">
                  Buena opción
                </TypographyComponent>
              </div>
            </CardComponent>

            <CardComponent variant="bordered" padding="md">
              <div class="text-center">
                <div class="mb-2">
                  <span class="text-3xl font-bold text-orange-600">6</span>
                  <span class="text-xl text-gray-500">/10</span>
                </div>
                <TypographyComponent variant="subtitle" class="mb-1">
                  Valor Nutricional
                </TypographyComponent>
                <TypographyComponent variant="caption" color="muted">
                  Moderado
                </TypographyComponent>
              </div>
            </CardComponent>
          </div>

          <!-- Mock Nutritional Info -->
          <CardComponent variant="elevated" padding="lg" class="mb-8">
            <TypographyComponent variant="subtitle" class="mb-4">
              Información Nutricional Destacada
            </TypographyComponent>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <TypographyComponent variant="caption" color="muted">Calorías</TypographyComponent>
                <TypographyComponent variant="body" class="font-semibold"
                  >245 kcal</TypographyComponent
                >
              </div>
              <div>
                <TypographyComponent variant="caption" color="muted">Proteínas</TypographyComponent>
                <TypographyComponent variant="body" class="font-semibold">8.2g</TypographyComponent>
              </div>
              <div>
                <TypographyComponent variant="caption" color="muted"
                  >Carbohidratos</TypographyComponent
                >
                <TypographyComponent variant="body" class="font-semibold">42g</TypographyComponent>
              </div>
              <div>
                <TypographyComponent variant="caption" color="muted">Grasas</TypographyComponent>
                <TypographyComponent variant="body" class="font-semibold">4.5g</TypographyComponent>
              </div>
            </div>
          </CardComponent>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonComponent variant="primary" size="lg" @click="resetToUpload">
              Analizar otro producto
            </ButtonComponent>
            <ButtonComponent variant="secondary" size="lg" :disabled="true">
              Descargar reporte
            </ButtonComponent>
          </div>
        </div>
      </Transition>
    </main>
  </div>
</template>

<style scoped>
/* Vue Transition animations */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.6s cubic-bezier(0.22, 0.9, 0.35, 1);
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Ensure smooth transitions between states */
.slide-enter-active {
  position: absolute;
  width: 100%;
}

.slide-leave-active {
  position: absolute;
  width: 100%;
}
</style>
