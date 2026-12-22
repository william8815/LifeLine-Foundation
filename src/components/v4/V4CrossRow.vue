<script setup>
// 區塊頂端與直線交會處的藍色十字（父層需 position: relative）
const DESK = [5, 18.3334, 41.6667, 51.6667, 76.6667, 95]
</script>

<template>
  <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 z-[4] h-0">
    <span v-for="x in DESK" :key="x" class="v4-xh hidden md:block" :style="{ left: x + '%' }" />
    <span class="v4-xh md:hidden" style="left: 16px" />
    <span class="v4-xh md:hidden" style="left: calc(100% - 16px)" />
  </div>
</template>
