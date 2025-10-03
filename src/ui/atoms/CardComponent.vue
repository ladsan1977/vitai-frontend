<template>
  <div :class="classes" role="region">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
type Variant = 'default' | 'elevated' | 'bordered'
type Padding = 'sm' | 'md' | 'lg'

const props = defineProps<{
  variant?: Variant
  padding?: Padding
}>()

const variant = props.variant ?? 'default'
const padding = props.padding ?? 'md'

const classes = computed(() => {
  const base = 'bg-white rounded-lg'
  const variantCls =
    variant === 'elevated' ? 'shadow-md' : variant === 'bordered' ? 'border border-slate-200' : ''
  const paddingCls = padding === 'sm' ? 'p-3' : padding === 'lg' ? 'p-6' : 'p-4'
  return [base, variantCls, paddingCls].filter(Boolean).join(' ')
})
</script>

<style scoped>
/* Card-specific scoped styles can go here if needed */
</style>
