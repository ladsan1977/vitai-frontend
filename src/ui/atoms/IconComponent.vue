<script setup lang="ts">
import { computed, type Component } from 'vue'
import {
  // Importa los íconos que usarás más comúnmente
  CloudArrowUpIcon,
  PhotoIcon,
  XMarkIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  HeartIcon,
  CameraIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon,
  UserIcon,
  QuestionMarkCircleIcon, // Fallback icon
} from '@heroicons/vue/24/outline'

// Props
interface Props {
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'default' | 'primary' | 'muted' | 'success' | 'warning' | 'error'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'default',
})

// Mapeo de nombres a componentes de Heroicons
const iconMap: Record<string, Component> = {
  'cloud-upload': CloudArrowUpIcon,
  photo: PhotoIcon,
  'x-mark': XMarkIcon,
  'check-circle': CheckCircleIcon,
  'exclamation-triangle': ExclamationTriangleIcon,
  'information-circle': InformationCircleIcon,
  heart: HeartIcon,
  camera: CameraIcon,
  document: DocumentTextIcon,
  chart: ChartBarIcon,
  cog: CogIcon,
  user: UserIcon,
  question: QuestionMarkCircleIcon,
}

// Obtener el componente de ícono o fallback
const iconComponent = computed(() => {
  return iconMap[props.name] || QuestionMarkCircleIcon
})

// Clases de tamaño
const sizeClasses = computed(() => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
  }
  return sizes[props.size]
})

// Clases de color
const colorClasses = computed(() => {
  const colors = {
    default: 'text-gray-600',
    primary: 'text-teal-600',
    muted: 'text-gray-400',
    success: 'text-emerald-600',
    warning: 'text-amber-600',
    error: 'text-red-600',
  }
  return colors[props.color]
})
</script>

<template>
  <component :is="iconComponent" :class="[sizeClasses, colorClasses]" aria-hidden="true" />
</template>
