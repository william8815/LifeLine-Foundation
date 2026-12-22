<script setup>
// 服務頁手機底部固定列：左橘色撥打、右連到獨居能力檢測
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <nav data-testid="v4-mobile-bar" :aria-label="t('common.v4.quick_actions')" class="sticky bottom-0 z-[6] flex h-[72px] border-t border-foundation-gray bg-paper md:hidden">
    <a href="tel:0287585858" class="flex flex-[1.5] flex-col justify-center bg-foundation-orange px-[18px] text-white no-underline">
      <b class="text-[19px] leading-[1.2]">{{ t('common.v4.consult') }}</b>
      <b class="text-[19px] leading-[1.2]">(02) 87585858</b>
    </a>
    <RouterLink to="/service-risk-check" class="flex flex-1 items-center justify-center border-l border-foundation-gray text-[17px] font-bold no-underline">
      {{ t('common.v4.do_check') }}
    </RouterLink>
  </nav>
</template>
