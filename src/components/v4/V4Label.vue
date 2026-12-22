<script setup>
defineProps({
  index: { type: String, default: '' },
  text: { type: String, required: true },
})
</script>

<template>
  <p class="v4-mono m-0 text-xs leading-relaxed">
    <template v-if="index">{{ index }} / </template>{{ text }}
  </p>
</template>
