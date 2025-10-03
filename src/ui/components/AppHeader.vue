<template>
  <header
    class="sticky top-0 z-50 bg-gradient-to-r from-teal-600 via-emerald-600 to-green-600 text-white shadow-lg"
  >
    <div class="container mx-auto px-6 sm:px-8 lg:px-10">
      <div class="flex items-center justify-between py-4 sm:py-5">
        <!-- Logo and Brand Section -->
        <div class="flex items-center space-x-4">
          <div class="flex flex-col">
            <TypographyComponent
              variant="display"
              class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight"
            >
              VitAI
            </TypographyComponent>
            <TypographyComponent
              variant="caption"
              class="text-xs sm:text-sm opacity-90 hidden sm:block"
            >
              Sistema de Análisis Nutricional Inteligente
            </TypographyComponent>
          </div>
        </div>

        <!-- Desktop Navigation and Counter -->
        <div class="hidden md:flex items-center space-x-6">
          <!-- Analysis Counter (conditionally shown) -->
          <div
            v-if="showAnalysisCounter && currentAnalyses !== undefined"
            class="flex items-center space-x-2"
          >
            <IconComponent name="chart-bar" class="w-5 h-5" />
            <TypographyComponent variant="body" class="font-medium">
              {{ currentAnalyses }}/{{ maxAnalyses }} análisis este mes
            </TypographyComponent>
          </div>

          <!-- Navigation Links (prepared for future) -->
          <nav class="hidden" aria-label="Main navigation">
            <ul class="flex items-center space-x-4">
              <li>
                <button
                  class="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
                  @click="handleNavigation('history')"
                >
                  <IconComponent name="clock" class="w-4 h-4" />
                  <TypographyComponent variant="body" class="font-medium">
                    Historial
                  </TypographyComponent>
                </button>
              </li>
              <li>
                <button
                  class="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
                  @click="handleNavigation('profile')"
                >
                  <IconComponent name="user" class="w-4 h-4" />
                  <TypographyComponent variant="body" class="font-medium">
                    Perfil
                  </TypographyComponent>
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <!-- Mobile Menu Button (prepared for future) -->
        <div class="md:hidden flex items-center space-x-4">
          <!-- Mobile Analysis Counter -->
          <div
            v-if="showAnalysisCounter && currentAnalyses !== undefined"
            class="flex items-center space-x-1"
          >
            <IconComponent name="chart-bar" class="w-4 h-4" />
            <TypographyComponent variant="caption" class="font-medium">
              {{ currentAnalyses }}/{{ maxAnalyses }}
            </TypographyComponent>
          </div>

          <!-- Hamburger Menu Button (prepared, not implemented yet) -->
          <button
            class="p-2 rounded-lg hover:bg-white/10 transition-colors hidden"
            @click="toggleMobileMenu"
            aria-label="Toggle mobile menu"
            aria-expanded="false"
          >
            <IconComponent name="menu" class="w-6 h-6" />
          </button>
        </div>
      </div>

      <!-- Mobile Menu (prepared structure, hidden for now) -->
      <div v-if="false" class="md:hidden border-t border-white/20 py-4">
        <nav aria-label="Mobile navigation">
          <ul class="space-y-2 px-2">
            <li>
              <button
                class="flex items-center space-x-3 w-full px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                @click="handleNavigation('history')"
              >
                <IconComponent name="clock" class="w-5 h-5" />
                <TypographyComponent variant="body" class="font-medium">
                  Historial
                </TypographyComponent>
              </button>
            </li>
            <li>
              <button
                class="flex items-center space-x-3 w-full px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                @click="handleNavigation('profile')"
              >
                <IconComponent name="user" class="w-5 h-5" />
                <TypographyComponent variant="body" class="font-medium">
                  Perfil
                </TypographyComponent>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TypographyComponent from '@/ui/atoms/TypographyComponent.vue'
import IconComponent from '@/ui/atoms/IconComponent.vue'

// Props definition
interface Props {
  showAnalysisCounter?: boolean
  currentAnalyses?: number
  maxAnalyses?: number
}

withDefaults(defineProps<Props>(), {
  showAnalysisCounter: false,
  maxAnalyses: 5,
})

// Emits
const emit = defineEmits<{
  navigate: [destination: string]
}>()

// State for mobile menu (prepared for future implementation)
const isMobileMenuOpen = ref(false)

// Methods
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const handleNavigation = (destination: string) => {
  emit('navigate', destination)
  // Close mobile menu if open
  isMobileMenuOpen.value = false
}
</script>

<style scoped>
/* Additional styles if needed */
header {
  backdrop-filter: blur(8px);
}

/* Ensure the header stays on top during scroll */
header {
  position: sticky;
  top: 0;
  z-index: 50;
}

/* Smooth transitions for interactive elements */
button {
  transition: all 0.2s ease-in-out;
}

/* Mobile-first responsive adjustments */
@media (max-width: 640px) {
  header {
    backdrop-filter: blur(4px);
  }
}
</style>
