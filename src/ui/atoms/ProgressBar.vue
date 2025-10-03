<template>
  <div class="w-full">
    <div class="flex items-center justify-between mb-2">
      <div class="flex items-center gap-2">
        <slot name="icon" />
        <strong class="text-sm text-gray-800" v-if="label">{{ label }}</strong>
      </div>
      <span class="text-sm font-semibold" :class="textColorClass">{{ score }}/{{ max }}</span>
    </div>

    <div class="w-full bg-gray-200 rounded-full overflow-hidden h-2">
      <div
        class="h-full rounded-full transition-all"
        :class="barColorClass"
        :style="{ width: pct }"
        role="progressbar"
        :aria-valuenow="score"
        :aria-valuemin="0"
        :aria-valuemax="max"
      ></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps<{
  score?: number
  max?: number
  label?: string
}>()

const score = props.score ?? 0
const max = props.max ?? 10
const label = props.label ?? ''

const pct = computed(() => {
  const val = Math.max(0, Math.min(score, max))
  return `${Math.round((val / max) * 100)}%`
})

const barColorClass = computed(() => {
  if (score >= 8) return 'bg-emerald-500'
  if (score >= 5) return 'bg-amber-500'
  return 'bg-red-500'
})

const textColorClass = computed(() => {
  if (score >= 8) return 'text-emerald-600'
  if (score >= 5) return 'text-amber-600'
  return 'text-red-600'
})
</script>

<style scoped>
/* Visual: width transition is handled by Tailwind's transition-all utility on the inner bar */
</style>
