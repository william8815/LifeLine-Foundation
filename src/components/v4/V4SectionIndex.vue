<script setup>
import { useI18n } from 'vue-i18n'

defineProps({
  items: { type: Array, required: true }, // [{ id, label }]
  tel: { type: Boolean, default: false },
  mail: { type: Boolean, default: false },
})
const { t } = useI18n()
</script>

<template>
  <nav
    :aria-label="t('common.v4.page_index')"
    class="v4-paper sticky top-[60px] z-[5] flex h-14 overflow-x-auto border-y border-foundation-gray lg:top-[80px] md:pl-[18.3334%]"
  >
    <a
      v-for="(item, i) in items"
      :key="item.id"
      :href="'#' + item.id"
      class="group flex shrink-0 items-center gap-2.5 border-l border-foundation-gray px-4 text-[15px] font-bold no-underline md:px-5"
    >
      <span class="v4-mono text-xs">{{ String.fromCharCode(65 + i) }}</span>
      <span class="group-hover:bg-foundation-beige">{{ item.label }}</span>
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
  </nav>
</template>
