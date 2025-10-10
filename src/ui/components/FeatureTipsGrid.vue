<template>
  <section class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
    <CardComponent
      variant="elevated"
      padding="md"
      class="tip-card bg-white border border-gray-100 rounded-lg p-3 flex items-start gap-3 hover:transform hover:-translate-y-1 hover:shadow-xl transition duration-200"
    >
      <i class="fas fa-camera text-teal-500 text-2xl mt-1" aria-hidden="true"></i>
      <div>
        <p class="font-medium text-gray-800">Calidad de imagen</p>
        <p class="text-sm text-gray-600">Buena iluminación y evita reflejos para un OCR preciso.</p>
      </div>
    </CardComponent>
    <CardComponent
      variant="elevated"
      padding="md"
      class="tip-card bg-white border border-gray-100 rounded-lg p-3 flex items-start gap-3 hover:transform hover:-translate-y-1 hover:shadow-xl transition duration-200"
    >
      <i class="fas fa-list-ul text-teal-500 text-2xl mt-1" aria-hidden="true"></i>
      <div>
        <p class="font-medium text-gray-800">Incluye ingredientes</p>
        <p class="text-sm text-gray-600">
          Si la info está en diferentes caras del empaque, sube varias fotos.
        </p>
      </div>
    </CardComponent>
    <CardComponent
      variant="elevated"
      padding="md"
      class="tip-card bg-white border border-gray-100 rounded-lg p-3 flex items-start gap-3 hover:transform hover:-translate-y-1 hover:shadow-xl transition duration-200"
    >
      <i class="fas fa-lock text-teal-500 text-2xl mt-1" aria-hidden="true"></i>
      <div>
        <p class="font-medium text-gray-800">Privacidad</p>
        <p class="text-sm text-gray-600">
          Las imágenes no se almacenan permanentemente por defecto.
        </p>
      </div>
    </CardComponent>
  </section>
</template>

<script setup lang="ts">
import CardComponent from '@/ui/atoms/CardComponent.vue'
</script>

<style scoped>
.tip-card {
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease;
}
.tip-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(2, 6, 23, 0.06);
}
</style>
