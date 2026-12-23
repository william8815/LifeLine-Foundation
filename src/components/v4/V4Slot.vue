<script setup>
// 交叉線佔位框（消息沒有圖片時使用）
defineProps({
  label: { type: String, required: true },
  ratio: { type: String, default: '4 / 3' },
})
</script>

<template>
  <div class="relative flex items-center justify-center border border-foundation-gray" :style="{ aspectRatio: ratio }">
    <svg aria-hidden="true" class="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <line x1="0" y1="0" x2="100" y2="100" stroke="#b4b4b4" vector-effect="non-scaling-stroke" />
      <line x1="100" y1="0" x2="0" y2="100" stroke="#b4b4b4" vector-effect="non-scaling-stroke" />
    </svg>
    <span class="v4-mono relative bg-paper px-2.5 py-1 text-xs">{{ label }}</span>
  </div>
</template>
