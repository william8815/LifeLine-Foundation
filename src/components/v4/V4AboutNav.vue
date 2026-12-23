<script setup>
// 關於我們分頁列：目前頁面藍底；其他頁加底線、移上米黃底；
// 手機可橫向捲動時右端出現「滑動 →」提示（占自己的位置、不蓋住連結），並把目前頁面捲進可見範圍
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useScrollHint } from '@/composables/useScrollHint.js'

defineProps({
  current: { type: String, required: true, validator: (v) => ['origin', 'org', 'history', 'contact', 'links'].includes(v) },
})
const { t } = useI18n()
const ITEMS = [
  { id: 'origin', to: '/about-origin', key: 'nav.v4.about_origin' },
  { id: 'org', to: '/about-org', key: 'nav.v4.about_org' },
  { id: 'history', to: '/about-history', key: 'nav.v4.about_history' },
  { id: 'contact', to: '/contact', key: 'nav.v4.contact' },
  { id: 'links', to: '/links', key: 'nav.v4.links' },
]
const scroller = ref(null)
const { canMore, measure, more, reveal } = useScrollHint(scroller)
onMounted(() => {
  reveal(scroller.value.querySelector('[aria-current="page"]'), false)
  measure()
})
</script>

<template>
  <nav :aria-label="t('nav.v4.about')" class="v4-paper relative z-[5] h-12 border-b border-foundation-gray flex">
    <div ref="scroller" data-about-scroll class="flex h-full min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]" @scroll.passive="measure">
      <span class="v4-mono hidden w-[18.3334%] shrink-0 items-center pl-[27.3%] text-[11px] md:flex md:pl-[5%]">
        ABOUT {{ t('nav.v4.about') }}
      </span>
      <RouterLink
        v-for="(item, i) in ITEMS"
        :key="item.id"
        :to="item.to"
        :aria-current="current === item.id ? 'page' : undefined"
        class="v4-tap flex shrink-0 items-center gap-2 border-r border-foundation-gray px-4 text-[14px] font-bold no-underline first-of-type:border-l md:px-5"
        :class="current === item.id ? 'bg-foundation-blue text-white' : 'hover:bg-foundation-beige active:bg-foundation-beige'"
      >
        <span class="v4-mono text-[11px]">A-0{{ i + 1 }}</span>
        <span :class="current === item.id ? '' : 'underline decoration-1 underline-offset-[6px]'">{{ t(item.key) }}</span>
      </RouterLink>
    </div>
    <button
      v-show="canMore"
      type="button"
      tabindex="-1"
      aria-hidden="true"
      data-testid="about-more"
      class="v4-mono flex shrink-0 items-center gap-1.5 border-l border-foundation-blue bg-paper px-3 text-xs font-bold text-foundation-blue"
      @click="more"
    >
      {{ t('common.v4.index_more') }}<span class="v4-go !h-6 !w-6 !text-sm">→</span>
    </button>
  </nav>
</template>
