<script setup>
import { computed } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4AboutNav from '@/components/v4/V4AboutNav.vue'

const { t, tm, rt } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('contact.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('contact.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('contact.seo.title')),
  description: computed(() => t('contact.seo.description')),
  ogTitle: computed(() => t('contact.seo.og_title')),
  ogDescription: computed(() => t('contact.seo.og_description')),
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('contact.seo.twitter_title')),
  twitterDescription: computed(() => t('contact.seo.twitter_description'))
})

const K = 'contact.v4.'
const list = (key) => tm(K + key).map((o) => (typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v)])) : rt(o)))
const routes = computed(() => list('routes'))
// 原站 Google 地圖嵌入網址（沿用）
const MAP_SRC = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.7828236113115!2d121.57682247605051!3d25.041457177810332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442aba682b6b063%3A0xe5a3c9b7e7b8a7!2zMTEw5Y-w5YyX5biC5L-h576p5Y2A5b-g5a2d5p2x6Lev5LqU5q61NTUy6JmfMTXokp8!5e0!3m2!1szh-TW!2stw!4v1703411000000!5m2!1szh-TW!2stw'
const MAP_LINK = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('110台北市信義區忠孝東路五段552號')
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />
    <V4AboutNav current="contact" />

    <!-- 標題 -->
    <section class="relative z-[1]" aria-labelledby="ct-h1">
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3 pt-8 lg:px-6 lg:py-12">
          <span class="v4-mono text-xs md:text-[13px]">13 / {{ t(K + 'section') }}</span>
          <span class="text-sm leading-[1.8] md:text-[15px]">{{ t(K + 'sub') }}</span>
        </div>
        <h1 id="ct-h1" class="v4-paper col-[2/3] m-0 self-start justify-self-start pb-12 pt-6 font-serif text-[48px] font-black leading-[1.12] md:text-[80px] lg:col-[3/4] lg:px-6 lg:pt-10 lg:text-[clamp(80px,7.8vw,112px)]">
          <span class="v4-line"><span>{{ t(K + 'title_1') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms">{{ t(K + 'title_2a') }}<span class="whitespace-nowrap"><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'title_hl') }}</span>{{ t(K + 'title_2b') }}</span></span></span>
        </h1>
      </div>
    </section>

    <!-- 聯絡資訊＋地圖 -->
    <section v-reveal class="v4-sec" :aria-label="t(K + 'info_label')">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_33.3333%_43.3333%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">C / {{ t(K + 'info_label') }}</p>
        <div class="col-[2/3] flex flex-col bg-paper pb-10 pt-6 lg:col-[3/4] lg:px-6 lg:pb-12 lg:pt-10">
          <a href="tel:0287585858" class="flex flex-col gap-1 bg-foundation-orange px-6 py-[22px] text-white no-underline hover:bg-[#d96300]">
            <b class="text-[19px]">{{ t(K + 'phone_head') }} →</b>
            <b class="text-[36px] leading-[1.2] md:text-[48px]">(02) 87585858</b>
          </a>
          <div class="grid grid-cols-[80px_minmax(0,1fr)] border-b border-foundation-gray py-[22px] md:grid-cols-[96px_minmax(0,1fr)]">
            <span class="v4-mono pt-1 text-xs">MAIL {{ t(K + 'mail') }}</span>
            <a href="mailto:foundation@lifeline.net.tw" class="break-all text-lg font-bold underline underline-offset-[6px] md:text-xl">foundation@lifeline.net.tw</a>
          </div>
          <div class="grid grid-cols-[80px_minmax(0,1fr)] py-[22px] md:grid-cols-[96px_minmax(0,1fr)]">
            <span class="v4-mono pt-1 text-xs">ADDR {{ t(K + 'addr') }}</span>
            <address class="text-lg not-italic leading-[1.7] md:text-xl">
              <b>{{ t(K + 'addr_1') }}<br />{{ t(K + 'addr_2') }}</b><br />
              <span class="text-[15px]">{{ t(K + 'addr_note') }}</span>
            </address>
          </div>
          <a :href="MAP_LINK" target="_blank" rel="noopener" class="v4-link self-start">{{ t(K + 'open_map') }} <span aria-hidden="true">↗</span></a>
        </div>
        <figure class="col-[2/3] m-0 flex flex-col gap-2.5 bg-paper pb-12 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pt-10">
          <iframe
            :src="MAP_SRC"
            :title="t(K + 'map_title')"
            class="block h-[320px] w-full border border-foundation-blue md:h-[440px]"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
          <figcaption class="v4-mono text-xs">{{ t(K + 'map_caption') }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- 交通方式 -->
    <section v-reveal class="v4-sec" aria-labelledby="ct-route">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 lg:px-6">
          <span class="v4-mono text-[13px]">R / {{ t(K + 'route_label') }}</span>
          <h2 id="ct-route" class="m-0 font-serif text-[26px] font-black leading-[1.35] lg:text-[24px] xl:text-[30px]">{{ t(K + 'route_title_1') }}<br />{{ t(K + 'route_title_2') }}</h2>
        </div>
        <div class="col-[2/3] bg-paper pb-14 pt-6 lg:col-[3/4] lg:px-6 lg:pt-8">
          <ul class="m-0 list-none border-t border-foundation-blue p-0 md:hidden">
            <li v-for="r in routes" :key="r.stop" class="flex flex-col gap-1 border-b border-foundation-gray py-4">
              <span class="v4-mono text-xs">{{ r.mode }} · {{ r.time }}</span>
              <b class="font-serif text-lg">{{ r.stop }}</b>
              <span class="text-[15px] leading-[1.8]">{{ r.walk }}</span>
            </li>
          </ul>
          <div class="hidden md:block">
            <table class="v4-spec text-base">
              <caption class="v4-mono pb-3 text-left text-[13px]">{{ t(K + 'table_caption') }}</caption>
              <thead><tr><th scope="col">{{ t(K + 'col_mode') }}</th><th scope="col">{{ t(K + 'col_stop') }}</th><th scope="col">{{ t(K + 'col_walk') }}</th><th scope="col">{{ t(K + 'col_time') }}</th></tr></thead>
              <tbody>
                <tr v-for="r in routes" :key="r.stop">
                  <td class="v4-mono whitespace-nowrap text-[13px]">{{ r.mode }}</td>
                  <td class="font-serif text-lg font-bold md:text-[22px]">{{ r.stop }}</td>
                  <td>{{ r.walk }}</td>
                  <td class="v4-mono whitespace-nowrap">{{ r.time }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="m-0 mt-4 text-sm leading-[1.8]">{{ t(K + 'bus_lines') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
