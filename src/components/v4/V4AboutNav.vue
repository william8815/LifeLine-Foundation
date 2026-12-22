<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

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
</script>

<template>
  <nav :aria-label="t('nav.v4.about')" class="v4-paper relative z-[5] flex h-12 overflow-x-auto border-b border-foundation-gray">
    <span class="v4-mono hidden w-[18.3334%] shrink-0 items-center pl-[27.3%] text-[11px] md:flex md:pl-[5%]">
      ABOUT {{ t('nav.v4.about') }}
    </span>
    <RouterLink
      v-for="(item, i) in ITEMS"
      :key="item.id"
      :to="item.to"
      :aria-current="current === item.id ? 'page' : undefined"
      class="flex shrink-0 items-center gap-2 border-r border-foundation-gray px-4 text-[14px] font-bold no-underline first-of-type:border-l md:px-5"
      :class="current === item.id ? 'bg-foundation-blue text-white' : 'hover:bg-foundation-beige'"
    >
      <span class="v4-mono text-[11px]">A-0{{ i + 1 }}</span>{{ t(item.key) }}
    </RouterLink>
  </nav>
</template>
