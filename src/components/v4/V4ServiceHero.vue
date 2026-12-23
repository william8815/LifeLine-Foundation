<script setup>
import V4GoLink from './V4GoLink.vue'
// 標籤文字尾端的箭頭改由箭頭方塊表示
const stripArrow = (s) => String(s).replace(/\s*[→↓]\s*$/, '')
// 服務頁標題區：麵包屑、編號標籤、大標、引言（slot）、行動按鈕、右側主圖＋尺寸標
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

defineProps({
  animate: { type: Boolean, default: false }, // 載入時標題逐行揭露、主圖淡入
  code: { type: String, required: true }, // 'S-01'
  tag: { type: String, required: true }, // 'EMERGENCY · 醫護警政連動'
  crumb: { type: String, required: true }, // 頁名
  titleLines: { type: Array, required: true },
  vertical: { type: String, default: '' },
  tel: { type: String, required: true }, // 橘色按鈕文字
  secondary: { type: Object, required: true }, // { to | href, label }
  img: { type: Object, required: true }, // { src, alt, dim, fig, fit }
})
const { t } = useI18n()
</script>

<template>
  <section class="relative z-[1]" :aria-label="titleLines.join('')">
    <p v-if="vertical" aria-hidden="true" class="absolute left-[1.4%] top-20 m-0 hidden font-serif text-[20px] font-bold tracking-[.2em] [writing-mode:vertical-rl] lg:block">{{ vertical }}</p>
    <div class="v4-grid lg:min-h-[640px] lg:content-start">
      <p class="v4-mono v4-paper col-[2/3] m-0 pt-5 text-xs md:col-[2/6] md:pl-6 md:pt-8 md:text-[13px] lg:row-start-1">
        <RouterLink to="/" class="underline underline-offset-4">{{ t('nav.v4.home') }}</RouterLink> / {{ t('nav.v4.services') }} / {{ code }} {{ crumb }}
      </p>
      <div class="col-[2/3] mt-6 flex flex-col gap-2 md:col-[2/6] md:pl-4 lg:col-[2/5] lg:row-start-2">
        <span class="v4-mono v4-paper self-start text-xs md:pl-2 md:text-[13px]">{{ code }} / {{ tag }}</span>
        <h1 class="v4-paper m-0 self-start font-serif text-[52px] font-black leading-[1.1] md:text-[96px] lg:text-[clamp(96px,8.9vw,128px)]">
          <template v-for="(line, i) in titleLines" :key="i"><br v-if="i > 0" /><span :class="animate ? 'v4-line' : ''"><span :style="{ '--ld': i * 140 + 'ms' }">{{ line }}</span></span></template>
        </h1>
      </div>
      <figure class="col-[2/3] m-0 mt-8 md:col-[2/7] lg:col-[5/7] lg:row-[1/6] lg:mt-10 lg:pl-6" :class="animate ? 'v4-fade-in' : ''" style="--ld: 300ms">
        <img
          data-testid="service-hero-img"
          :src="img.src"
          :alt="img.alt"
          class="block h-[260px] w-full md:h-[420px] lg:h-[460px]"
          :class="img.fit === 'contain' ? 'bg-white object-contain' : 'bg-black object-cover'"
        />
        <div class="v4-dim v4-mono"><span>{{ img.dim }}</span></div>
        <figcaption class="v4-mono v4-paper mt-2.5 text-xs">{{ img.fig }}</figcaption>
      </figure>
      <p class="v4-paper col-[2/3] m-0 mt-8 text-base leading-[1.9] md:col-[3/5] md:pl-4 md:text-lg lg:row-start-3 lg:mt-10">
        <slot name="lead" />
      </p>
      <div class="col-[2/3] mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 pb-12 md:col-[3/6] md:pl-4 lg:row-start-4 lg:pb-14">
        <a href="tel:0287585858" class="inline-flex h-14 items-center bg-foundation-orange px-6 text-[19px] font-bold text-white no-underline hover:bg-[#d45f00]">{{ tel }}</a>
        <V4GoLink v-if="secondary.to" :to="secondary.to">{{ stripArrow(secondary.label) }}</V4GoLink>
        <V4GoLink v-else :href="secondary.href">{{ stripArrow(secondary.label) }}</V4GoLink>
      </div>
    </div>
  </section>
</template>
