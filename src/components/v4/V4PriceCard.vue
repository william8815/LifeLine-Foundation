<script setup>
// 價格卡：產品名、NT$ 價格、補充說明、立即購買＋橘色撥打
import { useI18n } from 'vue-i18n'
defineProps({
  product: { type: String, required: true },
  price: { type: String, required: true },
  note: { type: String, default: '' },
  tel: { type: String, required: true },
})
const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col bg-paper">
    <span class="v4-mono text-xs">{{ product }}</span>
    <b class="mt-3 font-serif text-[56px] font-black leading-[1.1] md:text-[72px]"><span class="v4-mono mr-1.5 text-[20px] font-semibold">NT$</span>{{ price }}</b>
    <span v-if="note" class="mt-2 text-[15px]">{{ note }}</span>
    <div class="mt-7 flex flex-col">
      <!-- 原頁「立即購買」即為 #，尚無購買網址 -->
      <a href="#" class="flex h-14 items-center justify-between bg-foundation-blue px-6 text-[17px] font-bold text-white no-underline hover:bg-[#1a3895] md:h-16 md:text-[19px]">
        {{ t('common.v4.buy') }} <span aria-hidden="true">→</span>
      </a>
      <a href="tel:0287585858" class="flex h-14 items-center bg-foundation-orange px-6 text-[19px] font-bold text-white no-underline hover:bg-[#d45f00] md:h-16">{{ tel }}</a>
    </div>
  </div>
</template>
