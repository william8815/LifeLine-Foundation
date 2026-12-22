<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  to: { type: String, default: '' },
  href: { type: String, default: '' },
  variant: { type: String, default: 'blue', validator: (v) => ['blue', 'orange', 'line'].includes(v) },
  arrow: { type: Boolean, default: false },
})

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))
const attrs = computed(() => (props.to ? { to: props.to } : props.href ? { href: props.href } : { type: 'button' }))
const VARIANTS = {
  blue: 'bg-foundation-blue text-white hover:bg-[#17328a] text-[17px]',
  orange: 'bg-foundation-orange text-white hover:bg-[#d45f00] text-[19px]',
  line: 'border border-foundation-blue bg-paper text-foundation-blue hover:bg-foundation-beige text-[17px]',
}
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="inline-flex min-h-[56px] items-center justify-between gap-3 px-6 font-bold no-underline transition-colors"
    :class="VARIANTS[variant]"
  >
    <slot />
    <span v-if="arrow" aria-hidden="true">→</span>
  </component>
</template>
