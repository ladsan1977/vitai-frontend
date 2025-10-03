<template>
  <span :class="classes" role="status" :aria-label="ariaLabel">
    <slot>{{ defaultLabel }}</slot>
  </span>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

type Variant = 'success' | 'warning' | 'error' | 'info' | 'score'
type Size = 'sm' | 'md'

const props = defineProps<{
  variant?: Variant
  size?: Size
  score?: number
  ariaLabel?: string
}>()

const variant = props.variant ?? 'info'
const size = props.size ?? 'md'
const score = props.score ?? 0
const ariaLabel = props.ariaLabel ?? ''

const defaultLabel = computed(() => {
  if (variant === 'score') return `${score}/10`
  return ''
})

const classes = computed(() => {
  const base = 'inline-flex items-center gap-2 font-semibold rounded-full px-2.5'
  const sizeCls = size === 'sm' ? 'text-xs py-0.5' : 'text-sm py-1'
  let colorCls = 'bg-slate-100 text-slate-800' // fallback for info
  if (variant === 'success') colorCls = 'bg-emerald-100 text-emerald-800'
  else if (variant === 'warning') colorCls = 'bg-amber-100 text-amber-800'
  else if (variant === 'error') colorCls = 'bg-red-100 text-red-800'
  else if (variant === 'info') colorCls = 'bg-slate-100 text-slate-800'
  else if (variant === 'score') {
    // Score: 0-10 -> color mapping
    if (score >= 8) colorCls = 'bg-emerald-100 text-emerald-800'
    else if (score >= 5) colorCls = 'bg-amber-100 text-amber-800'
    else colorCls = 'bg-red-100 text-red-800'
  }
  return [base, sizeCls, colorCls].filter(Boolean).join(' ')
})
</script>

<style scoped>
/* Nothing custom; styling handled by Tailwind classes */
</style>
