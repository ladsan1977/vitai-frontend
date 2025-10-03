<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Using AppHeader component -->
    <AppHeader :show-analysis-counter="true" :current-analyses="3" :max-analyses="5" />

    <main class="container mx-auto px-6 py-8">
      <!-- AppHeader Component Examples -->
      <section class="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 class="text-lg font-semibold mb-4">AppHeader Component Examples</h2>

        <div class="space-y-4">
          <div>
            <p class="text-sm text-gray-600 mb-2">Header sin contador (default):</p>
            <div class="border rounded-lg overflow-hidden">
              <AppHeader />
            </div>
          </div>

          <div>
            <p class="text-sm text-gray-600 mb-2">Header con contador de análisis:</p>
            <div class="border rounded-lg overflow-hidden">
              <AppHeader :show-analysis-counter="true" :current-analyses="2" :max-analyses="10" />
            </div>
          </div>
        </div>
      </section>

      <h1 class="text-2xl font-bold text-gray-800 mb-4">Componentes UI — Átomos</h1>

      <div class="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2">
        <!-- Buttons Section -->
        <section class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-lg font-semibold mb-4">Buttons</h2>
          <div class="flex flex-wrap gap-3 items-center">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Button :loading="true">Loading</Button>
            <Button fullWidth>Full width</Button>
          </div>
        </section>

        <!-- Cards Section -->
        <section class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-lg font-semibold mb-4">Cards</h2>
          <div class="grid sm:grid-cols-3 gap-4">
            <Card>Default card</Card>
            <Card variant="elevated">Elevated card</Card>
            <Card variant="bordered" padding="lg">Bordered large padding</Card>
          </div>
        </section>

        <!-- Badges Section -->
        <section class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-lg font-semibold mb-4">Badges</h2>
          <div class="flex gap-3 items-center flex-wrap">
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="score" :score="9">9/10</Badge>
            <Badge variant="score" :score="4">4/10</Badge>
          </div>
        </section>

        <!-- Progress Bars Section -->
        <section class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-lg font-semibold mb-4">Progress Bars (perfil scores)</h2>
          <div class="grid gap-4">
            <div>
              <ProgressBar :score="9" label="Excelente" :max="10">
                <template #icon><i class="fas fa-star text-emerald-500"></i></template>
              </ProgressBar>
            </div>
            <div>
              <ProgressBar :score="6" label="Moderado" :max="10">
                <template #icon><i class="fas fa-heart text-amber-500"></i></template>
              </ProgressBar>
            </div>
            <div>
              <ProgressBar :score="3" label="Bajo" :max="10">
                <template #icon><i class="fas fa-exclamation-triangle text-red-500"></i></template>
              </ProgressBar>
            </div>
          </div>
        </section>

        <!-- Upload Zone Section -->
        <section class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-lg font-semibold mb-4">Upload Zone</h2>
          <UploadZone
            v-model:files="files"
            accept="image/*"
            :maxFiles="5"
            hint="Solo se permiten imágenes. Tamaño máximo por imagen: 5MB."
            ariaLabel="Área de carga de archivos"
          />
        </section>

        <!-- File List Section -->
        <section class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-lg font-semibold mb-4">File List with Thumbnails</h2>
          <FileList
            :files="files"
            size="md"
            :maxFiles="5"
            @remove="handleFileRemove"
            @clear="handleFilesClear"
          />
        </section>

        <!-- Icons Section -->
        <section class="bg-white rounded-xl shadow-lg p-6">
          <h2 class="text-lg font-semibold mb-4">Icons</h2>
          <div class="flex items-center gap-4 flex-wrap">
            <!-- Tamaños diferentes -->
            <Icon name="cloud-upload" size="sm" />
            <Icon name="camera" size="md" color="primary" />
            <Icon name="check-circle" size="lg" color="success" />
            <Icon name="exclamation-triangle" size="xl" color="warning" />

            <!-- Íconos con colores específicos -->
            <Icon name="heart" color="error" />
            <Icon name="photo" color="muted" />

            <!-- Fallback - ícono no encontrado muestra question mark -->
            <Icon name="icono-inexistente" color="primary" />
          </div>
        </section>

        <!-- Typography Section -->
        <section class="bg-white rounded-xl shadow-lg p-6 lg:col-span-2 xl:col-span-1">
          <h2 class="text-lg font-semibold mb-4">Typography</h2>
          <div class="space-y-4">
            <!-- Display - Hero titles -->
            <Typography variant="display" color="primary">
              VitAI - Análisis Nutricional
            </Typography>

            <!-- Title - Section headers -->
            <Typography variant="title" as="h2">Analiza tu producto</Typography>

            <!-- Subtitle - Subsection headers -->
            <Typography variant="subtitle" as="h3" color="muted">
              Información nutricional
            </Typography>

            <!-- Body - Regular text -->
            <Typography variant="body">
              Sube hasta 5 imágenes de la tabla nutricional e ingredientes.
            </Typography>

            <!-- Caption - Small text, metadata -->
            <Typography variant="caption" color="muted">
              Este análisis es informativo y no sustituye el consejo médico.
            </Typography>

            <!-- Colores específicos -->
            <Typography variant="body" color="success">
              ✓ Producto recomendado para celíacos
            </Typography>

            <Typography variant="body" color="warning">⚠ Consumir con precaución</Typography>

            <!-- Flexibilidad de tag HTML -->
            <Typography variant="subtitle" as="span" color="primary">Puntuación: 9/10</Typography>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '@/ui/components/AppHeader.vue'
import Button from '@/ui/atoms/ButtonComponent.vue'
import Card from '@/ui/atoms/CardComponent.vue'
import Badge from '@/ui/atoms/BadgeComponent.vue'
import ProgressBar from '@/ui/atoms/ProgressBar.vue'
import UploadZone from '@/ui/atoms/UploadZone.vue'
import FileList from '@/ui/atoms/FileList.vue'
import Icon from '@/ui/atoms/IconComponent.vue'
import Typography from '@/ui/atoms/TypographyComponent.vue'

/**
 * Reactive ref for files array to handle file uploads
 */
const files = ref<File[]>([])

/**
 * Handle file removal at specific index
 */
const handleFileRemove = (index: number): void => {
  files.value.splice(index, 1)
}

/**
 * Clear all files
 */
const handleFilesClear = (): void => {
  files.value = []
}
</script>

<style scoped>
/* Page-specific styles */
</style>
