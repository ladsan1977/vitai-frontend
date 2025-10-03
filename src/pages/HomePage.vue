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
      <div class="max-w-4xl mx-auto">
        <section class="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 class="text-2xl font-semibold mb-4">Bienvenido a VitAI</h2>
          <p class="text-gray-600 mb-6">
            VitAI es una plataforma avanzada de análisis nutricional que utiliza inteligencia
            artificial para evaluar productos alimenticios y proporcionar información detallada
            sobre su valor nutricional.
          </p>
          <div class="flex gap-4">
            <router-link
              to="/showcase"
              class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-600 to-green-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-green-700 transition-colors"
            >
              Ver Componentes UI
            </router-link>
          </div>
        </section>

        <section class="grid md:grid-cols-3 gap-6">
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="text-teal-600 text-3xl mb-3">
              <i class="fas fa-camera"></i>
            </div>
            <h3 class="text-lg font-semibold mb-2">Análisis por Imagen</h3>
            <p class="text-gray-600 text-sm">
              Sube fotos de etiquetas nutricionales para análisis instantáneo
            </p>
          </div>

          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="text-green-600 text-3xl mb-3">
              <i class="fas fa-chart-bar"></i>
            </div>
            <h3 class="text-lg font-semibold mb-2">Puntuación Nutricional</h3>
            <p class="text-gray-600 text-sm">
              Obtén una evaluación completa del perfil nutricional del producto
            </p>
          </div>

          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="text-emerald-600 text-3xl mb-3">
              <i class="fas fa-shield-alt"></i>
            </div>
            <h3 class="text-lg font-semibold mb-2">Recomendaciones</h3>
            <p class="text-gray-600 text-sm">
              Recibe sugerencias personalizadas basadas en tus necesidades
            </p>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/ui/components/AppHeader.vue'

// HomePage component - Landing page for VitAI application

// Handle navigation events from header (for future implementation)
const handleNavigation = (destination: string) => {
  console.log('Navigation to:', destination)
  // Future: implement navigation logic
}
</script>

<style scoped>
/* Page-specific styles */
</style>
