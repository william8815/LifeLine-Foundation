<script setup>
// 四步驟連線軌跡：桌機交錯排列並以淺藍折線相連，手機／平板改直列＋左側直線
defineProps({
  steps: { type: Array, required: true }, // [{ code, title, desc, img?: { src, alt } }]
})
</script>

<template>
  <ol class="relative m-0 grid list-none gap-4 p-0 pl-6 md:pl-10 lg:grid-cols-4 lg:gap-14 lg:py-[60px] lg:pl-6">
    <span aria-hidden="true" class="absolute bottom-6 left-[3px] top-6 w-0.5 bg-foundation-lightblue md:left-4 lg:hidden" />
    <li
      v-for="(step, i) in steps"
      :key="step.code"
      class="v4-node relative self-start"
      :class="i % 2 === 1 ? 'lg:mt-[150px]' : ''"
    >
      <span aria-hidden="true" class="absolute left-[-25px] top-6 h-2 w-2 bg-foundation-lightblue md:left-[-28px] lg:hidden" />
      <span class="v4-mono text-xs">{{ step.code }}</span>
      <b class="font-serif text-[22px]">{{ step.title }}</b>
      <span class="text-sm leading-[1.7]">{{ step.desc }}</span>
      <img
        v-if="step.img"
        data-testid="step-img"
        :src="step.img.src"
        :alt="step.img.alt"
        loading="lazy"
        class="mt-2 block aspect-video w-full border lg:aspect-[4/3] border-foundation-blue bg-white object-cover"
      />
      <svg
        v-if="i < steps.length - 1"
        aria-hidden="true"
        class="absolute left-full hidden lg:block"
        :class="i % 2 === 0 ? 'top-[58px]' : 'top-[-92px]'"
        width="56" height="158" viewBox="0 0 56 158" fill="none"
      >
        <polyline :points="i % 2 === 0 ? '0,4 28,4 28,154 56,154' : '0,154 28,154 28,4 56,4'" stroke="#60a5fa" stroke-width="2" />
        <rect x="24" :y="i % 2 === 0 ? 0 : 150" width="8" height="8" fill="#60a5fa" />
        <rect x="24" :y="i % 2 === 0 ? 150 : 0" width="8" height="8" fill="#60a5fa" />
      </svg>
    </li>
  </ol>
</template>
