<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  variant?: 'display' | 'title' | 'subtitle' | 'body' | 'caption'
  color?: 'default' | 'muted' | 'primary' | 'success' | 'warning' | 'error'
}

const props = withDefaults(defineProps<Props>(), {
  as: 'p',
  variant: 'body',
  color: 'default',
})

// Clases base por variant
const variantClasses = computed(() => {
  const variants = {
    display: 'text-4xl md:text-5xl font-bold leading-tight',
    title: 'text-2xl md:text-3xl font-bold leading-tight',
    subtitle: 'text-xl md:text-2xl font-semibold leading-snug',
    body: 'text-base leading-relaxed',
    caption: 'text-sm leading-normal',
  }
  return variants[props.variant]
})

// Clases de color
const colorClasses = computed(() => {
  const colors = {
    default: 'text-gray-800',
    muted: 'text-gray-600',
    primary: 'text-teal-700',
    success: 'text-emerald-700',
    warning: 'text-amber-700',
    error: 'text-red-700',
  }
  return colors[props.color]
})

// Mapeo sugerido de variant a tag HTML semántico (si no se especifica 'as')
const defaultTag = computed(() => {
  const tagMap = {
    display: 'h1',
    title: 'h2',
    subtitle: 'h3',
    body: 'p',
    caption: 'span',
  }
  return props.as || tagMap[props.variant]
})
</script>

<template>
  <component :is="defaultTag" :class="[variantClasses, colorClasses]">
    <slot />
  </component>
</template>
