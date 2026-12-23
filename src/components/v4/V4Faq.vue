<script setup>
// 常見問題：原生 <details>，第一題預設展開；整列可點（移上米黃底），右側 36px 方塊 +／×
defineProps({
  prefix: { type: String, required: true }, // 例 'E'
  items: { type: Array, required: true }, // [{ q, a }]
})
</script>

<template>
  <div>
    <details v-for="(item, i) in items" :key="i" class="v4-faq border-b border-foundation-gray" :open="i === 0">
      <summary class="v4-tap flex min-h-[44px] items-center gap-4 px-2 py-4 hover:bg-foundation-beige md:gap-6 md:px-3 md:py-[22px]">
        <span class="v4-mono w-8 shrink-0 text-xs md:w-10">{{ prefix }}-{{ i + 1 }}</span>
        <span class="flex-1 font-serif text-lg font-bold leading-[1.5] md:text-2xl">{{ item.q }}</span>
        <span class="v4-pm flex h-9 w-9 shrink-0 items-center justify-center border border-foundation-blue bg-paper text-2xl leading-none" aria-hidden="true"><span class="v4-pm-glyph">+</span></span>
      </summary>
      <p class="m-0 mb-6 ml-14 mr-2 text-base leading-[1.9] md:ml-[76px] md:text-[17px]">{{ item.a }}</p>
    </details>
  </div>
</template>
