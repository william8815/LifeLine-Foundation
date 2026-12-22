<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from './LanguageSwitcher.vue'
// image
import logo from '@/assets/images/lifeline_logo.png'

const { t } = useI18n()
const route = useRoute()
const isMenuOpen = ref(false)
const openGroup = ref(null) // 'services' | 'about' | null

const GROUPS = {
  services: [
    { key: 'nav.service_emergency', to: '/service-emergency' },
    { key: 'nav.service_fall_detection', to: '/service-fall-detection' },
    { key: 'nav.service_tracking', to: '/service-tracking' },
    { key: 'nav.service_home_care', to: '/service-home-care' },
    { key: 'nav.v4.risk_check', to: '/service-risk-check' },
  ],
  about: [
    { key: 'nav.v4.about_origin', to: '/about-origin' },
    { key: 'nav.v4.about_org', to: '/about-org' },
    { key: 'nav.v4.about_history', to: '/about-history' },
    { key: 'nav.v4.contact', to: '/contact' },
    { key: 'nav.v4.links', to: '/links' },
  ],
}

// 主選單：01–06；current 決定哪一項加米黃底
const NAV = [
  { no: '01', key: 'services', group: 'services', current: ['/service-emergency', '/service-fall-detection', '/service-tracking'] },
  { no: '02', key: 'risk_check', to: '/service-risk-check', current: ['/service-risk-check'] },
  { no: '03', key: 'partners', to: '/service-home-care', current: ['/service-home-care'] },
  { no: '04', key: 'news', to: '/news', current: ['/news', '/news-detail'] },
  { no: '05', key: 'about', group: 'about', current: GROUPS.about.map((l) => l.to) },
  { no: '06', key: 'donate', to: '/donate', current: ['/donate'], mark: true },
]

const isCurrent = (item) => item.current.includes(route.path)

// 滑鼠移入會先展開；此時的點擊不應把它關掉
const hoverGroup = ref(null)
const onGroupEnter = (key) => {
  openGroup.value = key
  hoverGroup.value = key
}
const onGroupLeave = (key) => {
  if (openGroup.value === key) openGroup.value = null
  hoverGroup.value = null
}
const toggleGroup = (key) => {
  if (hoverGroup.value === key) {
    hoverGroup.value = null
    openGroup.value = key
    return
  }
  openGroup.value = openGroup.value === key ? null : key
}

// 焦點離開整個選單項目時收起
const onGroupFocusOut = (event, key) => {
  if (!event.currentTarget.contains(event.relatedTarget) && openGroup.value === key) openGroup.value = null
}

const triggers = ref({})
const onKeydown = (event) => {
  if (event.key !== 'Escape') return
  if (openGroup.value) {
    const key = openGroup.value
    openGroup.value = null
    triggers.value[key]?.focus()
  } else if (isMenuOpen.value) {
    closeMenu()
  }
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

const closeMenu = () => {
  isMenuOpen.value = false
  if (typeof document !== 'undefined') document.body.style.overflow = ''
}

watch(
  () => route.fullPath,
  () => {
    closeMenu()
    openGroup.value = null
  }
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-foundation-gray bg-paper text-foundation-blue">
    <!-- 桌機 -->
    <div class="v4-page hidden h-[88px] lg:flex">
      <div class="hidden w-[5%] shrink-0 xl:block" />
      <RouterLink to="/" class="flex w-[13.3334%] shrink-0 items-center border-l border-foundation-gray px-5">
        <img :src="logo" alt="生命連線基金會" class="w-full max-w-[150px] mix-blend-multiply" />
      </RouterLink>

      <nav :aria-label="t('nav.v4.main_menu')" class="flex min-w-0 flex-1">
        <div
          v-for="item in NAV"
          :key="item.no"
          class="relative flex min-w-0 flex-1 border-l border-foundation-gray"
          @mouseenter="item.group && onGroupEnter(item.group)"
          @mouseleave="item.group && onGroupLeave(item.group)"
          @focusout="item.group && onGroupFocusOut($event, item.group)"
        >
          <component
            :is="item.group ? 'button' : RouterLink"
            v-bind="item.group ? { type: 'button', 'aria-expanded': openGroup === item.group, 'aria-controls': 'v4-menu-' + item.group } : { to: item.to }"
            :ref="(el) => item.group && (triggers[item.group] = el)"
            class="group flex w-full flex-col justify-center gap-1 px-3 text-left no-underline xl:px-3.5"
            :aria-current="isCurrent(item) ? 'page' : undefined"
            @click="item.group && toggleGroup(item.group)"
          >
            <span class="v4-mono flex items-center gap-1.5 text-[11px]">
              <span v-if="item.mark" aria-hidden="true" class="h-[7px] w-[7px] bg-foundation-orange" />{{ item.no }}
            </span>
            <b
              class="self-start px-0.5 text-[14px] leading-snug group-hover:bg-foundation-beige xl:whitespace-nowrap xl:text-[15px]"
              :class="isCurrent(item) ? 'bg-foundation-beige' : ''"
            >{{ t('nav.v4.' + item.key) }}</b>
          </component>

          <div
            v-if="item.group"
            v-show="openGroup === item.group"
            :id="'v4-menu-' + item.group"
            class="absolute left-[-1px] top-full z-10 min-w-[240px] border border-foundation-blue bg-paper"
          >
            <RouterLink
              v-for="(link, i) in GROUPS[item.group]"
              :key="link.to"
              :to="link.to"
              class="flex items-center gap-3 border-t border-foundation-gray px-5 py-3 text-[15px] font-bold no-underline first:border-t-0 hover:bg-foundation-beige"
              :aria-current="route.path === link.to ? 'page' : undefined"
            >
              <span class="v4-mono text-[11px]">{{ item.no }}.{{ i + 1 }}</span>{{ t(link.key) }}
            </RouterLink>
          </div>
        </div>
      </nav>

      <div class="flex shrink-0 items-center border-l border-foundation-gray px-3 xl:px-4">
        <LanguageSwitcher />
      </div>
      <a
        href="tel:0287585858"
        class="flex w-[23.3334%] shrink-0 flex-col justify-center bg-foundation-orange px-5 text-white no-underline hover:bg-[#d45f00] xl:px-6"
      >
        <b class="text-[19px] leading-tight">{{ t('nav.v4.hotline') }}</b>
        <b class="text-[24px] leading-tight tracking-[.02em] xl:text-[28px]">(02) 87585858</b>
      </a>
    </div>

    <!-- 手機、平板 -->
    <div class="flex h-[60px] items-stretch lg:hidden">
      <RouterLink to="/" class="flex flex-1 items-center pl-7">
        <img :src="logo" alt="生命連線基金會" class="h-8 w-auto mix-blend-multiply" />
      </RouterLink>
      <button
        type="button"
        class="flex w-[60px] flex-col items-center justify-center gap-1 border-l border-foundation-gray"
        :aria-label="t(isMenuOpen ? 'common.v4.menu_close' : 'common.v4.menu_open')"
        :aria-expanded="isMenuOpen"
        aria-controls="v4-mobile-menu"
        @click="toggleMenu"
      >
        <template v-if="!isMenuOpen">
          <span aria-hidden="true" class="h-0.5 w-[22px] bg-foundation-blue" />
          <span aria-hidden="true" class="h-0.5 w-[22px] bg-foundation-blue" />
          <span class="v4-mono mt-0.5 text-[9px]">MENU</span>
        </template>
        <span v-else aria-hidden="true" class="text-2xl leading-none">×</span>
      </button>
    </div>

    <div
      v-show="isMenuOpen"
      id="v4-mobile-menu"
      class="fixed inset-x-0 bottom-0 top-[60px] z-40 overflow-y-auto border-t border-foundation-gray bg-paper lg:hidden"
    >
      <div class="flex items-center justify-between border-b border-foundation-gray py-4 pl-7 pr-4">
        <span class="v4-mono text-xs">{{ t('nav.v4.language') }}</span>
        <LanguageSwitcher />
      </div>
      <nav :aria-label="t('nav.v4.main_menu')">
        <template v-for="item in NAV" :key="item.no">
          <div v-if="item.group" class="border-b border-foundation-gray py-4 pl-7 pr-4">
            <p class="v4-mono m-0 text-[11px]">{{ item.no }} / {{ t('nav.v4.' + item.key) }}</p>
            <RouterLink
              v-for="link in GROUPS[item.group]"
              :key="link.to"
              :to="link.to"
              class="flex min-h-[44px] items-center text-[17px] font-bold no-underline"
              :class="route.path === link.to ? 'v4-hl self-start' : ''"
            >{{ t(link.key) }}</RouterLink>
          </div>
          <RouterLink
            v-else
            :to="item.to"
            class="flex min-h-[56px] items-center gap-3 border-b border-foundation-gray pl-7 pr-4 text-[17px] font-bold no-underline"
          >
            <span class="v4-mono text-[11px]">{{ item.no }}</span>
            <span :class="isCurrent(item) ? 'v4-hl' : ''">{{ t('nav.v4.' + item.key) }}</span>
          </RouterLink>
        </template>
      </nav>
      <div class="grid grid-cols-[1fr_auto]">
        <a href="tel:0287585858" class="flex flex-col justify-center bg-foundation-orange px-7 py-4 text-white no-underline">
          <b class="text-[19px] leading-tight">{{ t('nav.v4.hotline') }}</b>
          <b class="text-[22px] leading-tight">(02) 87585858</b>
        </a>
        <RouterLink to="/donate" class="flex items-center border-l border-foundation-gray px-5 text-[17px] font-bold no-underline">
          {{ t('nav.v4.donate') }} →
        </RouterLink>
      </div>
    </div>
  </header>
</template>
