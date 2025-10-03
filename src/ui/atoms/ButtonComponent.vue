<template>
  <button
    :class="classes"
    :disabled="isDisabled"
    @click="onClick"
    :aria-busy="loading ? 'true' : 'false'"
    :aria-disabled="isDisabled ? 'true' : 'false'"
    type="button"
  >
    <svg
      v-if="loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
    </svg>
    <span><slot /></span>
  </button>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const props = defineProps<{
  variant?: Variant
  size?: Size
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
}>()

const emit = defineEmits<{
  (e: 'click', ev: MouseEvent): void
}>()

const variant = props.variant ?? 'primary'
const size = props.size ?? 'md'
const disabled = props.disabled ?? false
const loading = props.loading ?? false
const fullWidth = props.fullWidth ?? false

const isDisabled = computed(() => disabled || loading)

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-300 transition'
  const width = fullWidth ? 'w-full' : ''
  const sizeCls =
    size === 'sm'
      ? 'px-3 py-1.5 text-sm rounded-md'
      : size === 'lg'
        ? 'px-5 py-3 text-base rounded-lg'
        : 'px-4 py-2 text-sm'
  let variantCls = ''
  if (variant === 'primary')
    variantCls =
      'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white'
  else if (variant === 'secondary') variantCls = 'bg-slate-100 hover:bg-slate-200 text-slate-900'
  else if (variant === 'ghost')
    variantCls = 'border border-teal-500 text-teal-500 hover:bg-teal-50 bg-transparent'
  else if (variant === 'danger') variantCls = 'bg-red-600 hover:bg-red-700 text-white'
  if (isDisabled.value) variantCls += ' opacity-60 cursor-not-allowed'
  return [base, width, sizeCls, variantCls].filter(Boolean).join(' ')
})

function onClick(e: MouseEvent) {
  if (isDisabled.value) return
  emit('click', e)
}
</script>

<style scoped>
/* spinner inherits currentColor */
svg {
  color: currentColor;
}
</style>
