<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import logo from '@/assets/images/lifeline_logo.png'

const { t } = useI18n()
const route = useRoute()

// 圖號：與 v4 設計稿的頁碼一致
const SHEETS = {
  Home: ['01', 'nav.v4.home'],
  ServiceRiskCheck: ['02', 'nav.v4.risk_check'],
  ServiceEmergency: ['03', 'nav.service_emergency'],
  ServiceFallDetection: ['04', 'nav.service_fall_detection'],
  ServiceTracking: ['05', 'nav.service_tracking'],
  ServiceHomeCare: ['06', 'nav.service_home_care'],
  News: ['07', 'nav.v4.news'],
  NewsDetail: ['08', 'nav.v4.news_detail'],
  AboutOrigin: ['09', 'nav.v4.about_origin'],
  AboutOrg: ['10', 'nav.v4.about_org'],
  AboutHistory: ['11', 'nav.v4.about_history'],
  Donate: ['12', 'nav.v4.donate'],
  Contact: ['13', 'nav.v4.contact'],
  Links: ['14', 'nav.v4.links'],
}
const sheet = computed(() => {
  const s = SHEETS[route.name] || SHEETS.Home
  return `${s[0]} / 14 — ${t(s[1])}`
})

const LINKS = [
  { key: 'nav.v4.services', to: '/service-emergency' },
  { key: 'nav.v4.risk_check', to: '/service-risk-check' },
  { key: 'nav.v4.partners', to: '/service-home-care' },
  { key: 'nav.v4.news', to: '/news' },
  { key: 'nav.v4.about', to: '/about-origin' },
  { key: 'nav.v4.donate', to: '/donate' },
  { key: 'nav.v4.contact', to: '/contact' },
  { key: 'nav.v4.links', to: '/links' },
]

// 社群連結（沿用原站頁尾的網址）
const SOCIAL = [
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100070009235861&locale=zh_TW' },
  { name: 'YouTube', href: 'https://www.youtube.com/@%E7%94%9F%E5%91%BD%E9%80%A3%E7%B7%9A%E5%9F%BA%E9%87%91%E6%9C%83-y3z' },
]
</script>

<template>
  <footer class="relative border-t border-foundation-gray bg-paper text-foundation-blue">
    <!-- 平板、桌機 -->
    <div class="v4-page relative hidden pb-8 md:grid md:grid-cols-[5%_13.3334%_23.3333%_35%_23.3333%]">
      <V4CrossRow />
      <div class="col-[2/3] px-4 py-7 xl:px-6">
        <img :src="logo" alt="生命連線基金會" class="w-full max-w-[150px] mix-blend-multiply" />
      </div>
      <div class="col-[3/4] flex flex-col gap-2 px-4 py-7 xl:px-6">
        <span class="v4-mono text-xs">ADDRESS {{ t('common.v4.address') }}</span>
        <span class="text-base leading-[1.7]">{{ t('contact.info.address_value') }}</span>
      </div>
      <div class="col-[4/5] flex flex-col gap-5 border-l border-foundation-gray px-4 py-7 xl:flex-row xl:gap-12 xl:px-6">
        <span class="flex flex-col gap-2">
          <span class="v4-mono text-xs">TEL {{ t('common.v4.tel') }}</span>
          <a href="tel:0287585858" class="text-base font-bold underline underline-offset-[5px]">(02) 87585858</a>
        </span>
        <span class="flex flex-col gap-2">
          <span class="v4-mono text-xs">MAIL {{ t('common.v4.mail') }}</span>
          <a href="mailto:foundation@lifeline.net.tw" class="break-all text-base underline underline-offset-[5px]">foundation@lifeline.net.tw</a>
        </span>
      </div>
      <div class="col-[5/6] flex flex-col gap-2 border-l border-foundation-gray px-4 py-7 xl:px-6">
        <span class="v4-mono text-xs">SHEET {{ t('common.v4.sheet') }}</span>
        <span class="v4-mono text-base">{{ sheet }}</span>
      </div>
      <div class="col-[2/6] flex flex-wrap justify-between gap-3 border-t border-foundation-gray px-4 pt-5 text-sm xl:px-6">
        <nav :aria-label="t('nav.v4.footer_links')" class="flex flex-wrap gap-x-6 gap-y-1">
          <RouterLink v-for="l in LINKS" :key="l.to + l.key" :to="l.to" class="underline">{{ t(l.key) }}</RouterLink>
        </nav>
        <span class="flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <span class="v4-mono text-xs">SOCIAL {{ t('common.v4.social') }}</span>
          <a v-for="s in SOCIAL" :key="s.name" :href="s.href" target="_blank" rel="noopener" class="font-bold underline">{{ s.name }} ↗<span class="sr-only">{{ t('common.v4.new_tab_sr') }}</span></a>
          <span>{{ t('common.v4.copyright') }}</span>
        </span>
      </div>
    </div>

    <!-- 手機 -->
    <div class="relative px-4 pb-6 pl-7 pt-6 md:hidden">
      <V4CrossRow />
      <dl class="m-0">
        <div class="grid grid-cols-[76px_1fr] border-t border-foundation-gray">
          <dt class="v4-mono py-3 text-[11px]">ADDR</dt>
          <dd class="m-0 py-2.5 text-sm leading-[1.7]">{{ t('contact.info.address_value') }}</dd>
        </div>
        <div class="grid grid-cols-[76px_1fr] border-t border-foundation-gray">
          <dt class="v4-mono py-3 text-[11px]">TEL</dt>
          <dd class="m-0 py-2.5"><a href="tel:0287585858" class="text-sm font-bold underline">(02) 87585858</a></dd>
        </div>
        <div class="grid grid-cols-[76px_1fr] border-y border-foundation-gray">
          <dt class="v4-mono py-3 text-[11px]">MAIL</dt>
          <dd class="m-0 py-2.5"><a href="mailto:foundation@lifeline.net.tw" class="text-sm underline">foundation@lifeline.net.tw</a></dd>
        </div>
      </dl>
      <nav :aria-label="t('nav.v4.footer_links')" class="flex flex-wrap gap-x-5 gap-y-1 pt-4 text-sm">
        <RouterLink v-for="l in LINKS" :key="l.to + l.key" :to="l.to" class="flex min-h-[44px] items-center underline">{{ t(l.key) }}</RouterLink>
      </nav>
      <div class="flex flex-wrap items-center gap-x-5 border-t border-foundation-gray pt-2 text-sm">
        <span class="v4-mono text-[11px]">SOCIAL</span>
        <a v-for="s in SOCIAL" :key="s.name" :href="s.href" target="_blank" rel="noopener" class="flex min-h-[44px] items-center font-bold underline">{{ s.name }} ↗<span class="sr-only">{{ t('common.v4.new_tab_sr') }}</span></a>
      </div>
      <p class="m-0 pt-3 text-xs">
        {{ t('common.v4.copyright') }}<br /><span class="v4-mono">{{ sheet }}</span>
      </p>
    </div>
  </footer>
</template>
