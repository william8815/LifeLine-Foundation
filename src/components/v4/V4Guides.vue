<script setup>
// 建築線稿的垂直直線：桌機 72/264/600/744/1104/1368（以 1440 換算），手機只留左右兩條
const DESK = [5, 18.3334, 41.6667, 51.6667, 76.6667, 95]
defineProps({ animate: { type: Boolean, default: false } }) // 載入時由上往下畫出
</script>

<template>
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 z-0">
    <span
      v-for="(x, i) in DESK"
      :key="x"
      class="absolute inset-y-0 hidden w-px bg-foundation-gray md:block"
      :class="animate ? 'v4-guide' : ''"
      :style="{ left: x + '%', '--ld': i * 90 + 'ms' }"
    />
    <span class="absolute inset-y-0 left-[16px] w-px bg-foundation-gray md:hidden" :class="animate ? 'v4-guide' : ''" />
    <span class="absolute inset-y-0 right-[16px] w-px bg-foundation-gray md:hidden" :class="animate ? 'v4-guide' : ''" style="--ld: 90ms" />
  </div>
</template>
