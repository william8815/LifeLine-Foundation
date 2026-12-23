<script setup>
// 本頁章節列：目前所在章節標米黃底（aria-current="location"）；
// 手機可橫向捲動時，右端出現「滑動 →」提示（占自己的位置、不蓋住連結），捲到底就消失
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScrollHint } from '@/composables/useScrollHint.js'

const props = defineProps({
  items: { type: Array, required: true }, // [{ id, label }]
  tel: { type: Boolean, default: false },
  mail: { type: Boolean, default: false },
})
const { t } = useI18n()
const scroller = ref(null)
const active = ref('')
const { canMore, measure, more, reveal } = useScrollHint(scroller)
let raf = 0

// 頁首＋章節列約 150px：章節頂端捲過這條線就算「目前章節」
function spy() {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    let cur = ''
    for (const it of props.items) {
      const sec = document.getElementById(it.id)
      if (sec && sec.getBoundingClientRect().top <= 160) cur = it.id
    }
    if (cur !== active.value) {
      active.value = cur
      // 手機上把目前章節捲進章節列可見範圍
      reveal(scroller.value && scroller.value.querySelector(`a[href="#${cur}"]`))
    }
  })
}
onMounted(() => {
  spy()
  window.addEventListener('scroll', spy, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', spy)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <nav :aria-label="t('common.v4.page_index')" class="v4-paper sticky top-[60px] z-[5] h-14 border-y border-foundation-gray lg:top-[88px] flex">
    <div ref="scroller" data-index-scroll class="flex h-full min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] md:pl-[18.3334%]" @scroll.passive="measure">
      <a
        v-for="(item, i) in items"
        :key="item.id"
        :href="'#' + item.id"
        :aria-current="active === item.id ? 'location' : undefined"
        class="v4-tap group flex shrink-0 items-center gap-2.5 border-l border-foundation-gray px-4 text-[15px] font-bold no-underline hover:bg-foundation-beige md:px-5"
        :class="active === item.id ? 'bg-foundation-beige' : ''"
      >
        <span class="v4-mono text-xs">{{ String.fromCharCode(65 + i) }}</span>
        <span class="underline decoration-1 underline-offset-[6px]">{{ item.label }}</span>
      </a>
      <a
        v-if="tel"
        href="tel:0287585858"
        class="ml-auto hidden shrink-0 items-center gap-2.5 border-x border-foundation-gray px-5 text-[15px] font-bold no-underline lg:flex"
      >
        <span class="v4-mono text-xs">TEL</span>(02) 87585858
      </a>
      <a
        v-else-if="mail"
        href="mailto:foundation@lifeline.net.tw"
        class="ml-auto hidden shrink-0 items-center gap-2.5 border-x border-foundation-gray px-5 text-[15px] font-bold no-underline lg:flex"
      >
        <span class="v4-mono text-xs">MAIL</span>foundation@lifeline.net.tw
      </a>
    </div>
    <button
      v-show="canMore"
      type="button"
      tabindex="-1"
      aria-hidden="true"
      data-testid="index-more"
      class="v4-mono flex shrink-0 items-center gap-1.5 border-l border-foundation-blue bg-paper px-3 text-xs font-bold text-foundation-blue"
      @click="more"
    >
      {{ t('common.v4.index_more') }}<span class="v4-go !h-6 !w-6 !text-sm">→</span>
    </button>
  </nav>
</template>
