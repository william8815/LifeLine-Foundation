<script setup>
// 箭頭方塊連結：右側藍底白箭頭＝可以點；移上或按下底色變米黃、箭頭右推
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  to: { type: String, default: '' },
  href: { type: String, default: '' },
  inverse: { type: Boolean, default: false }, // 放在藍底上
})
const tag = computed(() => (props.to ? RouterLink : 'a'))
const attrs = computed(() => (props.to ? { to: props.to } : { href: props.href }))
</script>

<template>
  <component :is="tag" v-bind="attrs" class="v4-golink group" :class="inverse ? 'v4-golink--inverse' : ''">
    <span class="v4-golink__label"><slot /></span>
    <span data-v4-go aria-hidden="true" class="v4-go">→</span>
  </component>
</template>
