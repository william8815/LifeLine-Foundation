<script setup>
import { RouterView } from "vue-router";
import { computed } from "vue";
import { useSeoMeta, useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import Header from "./components/layout/Header.vue";
import Footer from "./components/layout/Footer.vue";

const { locale } = useI18n();

// 預設 SEO Meta 資訊；html lang 跟著語言切換
useHead({
  htmlAttrs: { lang: computed(() => locale.value) },
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
    { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon-64.png' },
  ]
})
useSeoMeta({
  title: "生命連線基金會 - 官方網站",
  description: "致力於家醫計畫、緊急救援系統與老人協尋等守護生命的服務。",
  keywords: "生命連線, 基金會, 家醫計畫, 緊急救援, 老人協尋, 跌倒偵測",
});
</script>

<template>
  <div class="min-h-screen flex flex-col bg-paper font-sans text-foundation-blue">
    <Header />
    <main class="flex-grow mt-[60px] lg:mt-[88px]">
      <!-- 換頁淡入淡出（只動透明度；減少動態效果時 CSS 不設 transition） -->
      <RouterView v-slot="{ Component, route }">
        <Transition name="v4-route" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
    <Footer />
  </div>
</template>
