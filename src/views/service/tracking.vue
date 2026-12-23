<script setup>
import { computed } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4ServiceHero from '@/components/v4/V4ServiceHero.vue'
import V4SectionIndex from '@/components/v4/V4SectionIndex.vue'
import V4PriceCard from '@/components/v4/V4PriceCard.vue'
import V4SeeAlso from '@/components/v4/V4SeeAlso.vue'
import V4MobileBar from '@/components/v4/V4MobileBar.vue'
// images
import tracking1_1 from '@/assets/images/services/tracking1_1.png'
import tracking1_1_cn from '@/assets/images/services/tracking1_1_cn.png'
import tracking2_1 from '@/assets/images/services/tracking2_1.png'
import app1 from '@/assets/images/web/tracking1_2.webp'
import app1_cn from '@/assets/images/web/tracking1_2_cn.webp'
import app2 from '@/assets/images/web/tracking1_3.webp'
import app2_cn from '@/assets/images/web/tracking1_3_cn.webp'

const { t, tm, rt, locale } = useI18n()
const isZh_TW = computed(() => locale.value === 'zh-TW')
// App 截圖內有文字，依繁簡切換版本
const appShots = computed(() => {
  const alts = tm('service_tracking.v4.app_alts').map((a) => rt(a))
  return (isZh_TW.value ? [app1, app2] : [app1_cn, app2_cn]).map((src, i) => ({ src, alt: alts[i] }))
})

// SEO Metadata
useHead({
  title: computed(() => t('service_tracking.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('service_tracking.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('service_tracking.seo.title')),
  description: computed(() => t('service_tracking.seo.description')),
  ogTitle: computed(() => t('service_tracking.seo.og_title')),
  ogDescription: computed(() => t('service_tracking.seo.og_description')),
  ogImage: tracking2_1,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('service_tracking.seo.twitter_title')),
  twitterDescription: computed(() => t('service_tracking.seo.twitter_description'))
})
const K = 'service_tracking.v4.'
const list = (key) => tm(K + key).map((o) => (typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v)])) : rt(o)))
const index = computed(() => ['a', 'b', 'c'].map((id) => ({ id, label: t(K + 'idx_' + id) })))
const obj = (key) => Object.fromEntries(Object.entries(tm(K + key)).map(([k, v]) => [k, rt(v)]))
const flowStart = computed(() => [
  { code: '01 · ' + obj('flow_band').tag, ...obj('flow_band') },
  { code: '02 · ' + obj('flow_nfc').tag, ...obj('flow_nfc') },
])
const flowPlatform = computed(() => list('flow_platform').map((f, i) => ({ code: `M-${i + 1}`, ...f })))
const points = computed(() => list('points').map((p, i) => ({ code: `D-${i + 1}`, ...p })))
// 傳統手鍊只有「身分辨識」
const OLD_HAS = [true, false, false, false, false]
const compare = computed(() => ({ cols: list('t_cols'), rows: list('t_rows').map((name, i) => ({ name, old: OLD_HAS[i] })) }))
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />

    <V4ServiceHero
      animate
      code="S-03"
      tag="TRACKING · NFC × GPS"
      :crumb="t('nav.service_tracking')"
      :title-lines="[t(K + 'title_1'), t(K + 'title_2')]"
      :vertical="t(K + 'vertical')"
      :tel="t(K + 'hotline')"
      :secondary="{ href: '#c', label: t(K + 'price_jump') }"
      :img="{ src: isZh_TW ? tracking1_1 : tracking1_1_cn, alt: t(K + 'img_alt'), dim: t(K + 'img_dim'), fig: t(K + 'fig'), fit: 'contain' }"
    >
      <template #lead>{{ t(K + 'lead_a') }}<span class="v4-hl">{{ t(K + 'lead_hl') }}</span>{{ t(K + 'lead_b') }}</template>
    </V4ServiceHero>

    <V4SectionIndex :items="index" tel />

    <!-- A 運作方式 -->
    <section id="a" class="v4-anchor relative z-[1]" aria-labelledby="a-t">
      <div class="v4-grid pb-14 lg:min-h-[560px] lg:pb-0">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 self-start pt-10 md:col-[2/7] lg:col-[2/3] lg:px-6 lg:pt-11">
          <span class="v4-mono text-xs md:text-[13px]">A / {{ t(K + 'idx_a') }}</span>
          <h2 id="a-t" class="m-0 font-serif text-[26px] font-black leading-[1.4]">{{ t(K + 'a_title_1') }}<br class="hidden lg:block" />{{ t(K + 'a_title_2') }}</h2>
          <p class="m-0 text-sm leading-[1.8]">{{ t(K + 'a_desc') }}</p>
        </div>
        <!-- 手環 → 手機感應 → 協尋平台（M-1～M-3） -->
        <ol class="relative col-[2/3] m-0 mt-8 grid list-none gap-4 p-0 pl-6 md:col-[2/7] md:pl-10 lg:col-[3/7] lg:mt-14 lg:grid-cols-[22fr_8fr_22fr_18fr_35.6fr] lg:grid-rows-3 lg:gap-x-0 lg:gap-y-3 lg:pb-12 lg:pl-6">
          <span aria-hidden="true" class="absolute bottom-6 left-[3px] top-6 w-0.5 bg-foundation-lightblue md:left-4 lg:hidden" />
          <li v-for="(n, i) in flowStart" :key="n.code" class="v4-node relative self-center lg:row-start-2 lg:min-h-[140px]" :class="i === 0 ? 'lg:col-start-1' : 'lg:col-start-3'">
            <span aria-hidden="true" class="absolute left-[-25px] top-6 h-2 w-2 bg-foundation-lightblue md:left-[-28px] lg:hidden" />
            <span class="v4-mono text-xs">{{ n.code }}</span>
            <b class="font-serif text-[22px]">{{ n.title }}</b>
            <span class="text-sm leading-[1.7]">{{ n.desc }}</span>
          </li>
          <!-- 01 → 02 連線 -->
          <li aria-hidden="true" class="relative hidden lg:col-start-2 lg:row-start-2 lg:block">
            <span class="absolute left-0 right-0 top-1/2 h-0.5 bg-foundation-lightblue" />
            <span class="absolute right-[-4px] top-1/2 -mt-[3px] h-2 w-2 bg-foundation-lightblue" />
          </li>
          <!-- 02 → 平台 → M-1～M-3 分岔 -->
          <li class="relative lg:col-start-4 lg:row-[1/4]">
            <span aria-hidden="true" class="absolute left-0 top-1/2 hidden h-0.5 w-[33%] bg-foundation-lightblue lg:block" />
            <span aria-hidden="true" class="absolute left-[33%] top-[16.7%] hidden h-[66.6%] w-0.5 bg-foundation-lightblue lg:block" />
            <span v-for="y in ['16.7%', '50%', '83.3%']" :key="y" aria-hidden="true" class="absolute left-[33%] right-0 hidden h-0.5 bg-foundation-lightblue lg:block" :style="{ top: y }" />
            <span aria-hidden="true" class="absolute left-[33%] top-1/2 -ml-[3px] -mt-[3px] hidden h-2 w-2 bg-foundation-lightblue lg:block" />
            <span class="v4-mono v4-paper relative block py-1 text-[11px] lg:absolute lg:left-0 lg:top-1/2 lg:mt-3 lg:px-1 lg:py-0">{{ t(K + 'platform') }}</span>
          </li>
          <li v-for="(n, i) in flowPlatform" :key="n.code" class="v4-node relative lg:col-start-5 lg:min-h-[132px]" :class="['lg:row-start-1', 'lg:row-start-2', 'lg:row-start-3'][i]">
            <span aria-hidden="true" class="absolute left-[-25px] top-6 h-2 w-2 bg-foundation-lightblue md:left-[-28px] lg:hidden" />
            <span class="v4-mono text-xs">{{ n.code }}</span>
            <b class="font-serif text-[22px]">{{ n.title }}</b>
            <span class="text-sm leading-[1.7]">{{ n.desc }}</span>
          </li>
        </ol>
      </div>
    </section>

    <!-- B 裝置介紹 -->
    <section v-reveal id="b" class="v4-anchor v4-sec" aria-labelledby="b-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_33.3333%_43.3333%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 lg:px-6 lg:py-12">
          <span class="v4-mono text-xs md:text-[13px]">B / {{ t(K + 'idx_b') }}</span>
          <h2 id="b-t" class="m-0 font-serif text-[26px] font-black leading-[1.4]">{{ t(K + 'b_title_1') }}<br class="hidden lg:block" />{{ t(K + 'b_title_2') }}</h2>
        </div>
        <div class="col-[2/3] flex flex-col gap-4 bg-paper pt-6 lg:col-[3/4] lg:px-6 lg:py-12">
          <p class="m-0 font-serif text-[22px] font-bold leading-[1.55] md:text-[28px]">{{ t(K + 'b_lead_a') }}<span class="v4-hl">{{ t(K + 'b_lead_hl') }}</span>{{ t(K + 'b_lead_b') }}</p>
          <div class="mt-3 grid grid-cols-2 border-t border-foundation-blue">
            <div v-for="(p, i) in points" :key="p.code" class="flex flex-col gap-1.5 pt-[18px]" :class="i === 0 ? 'pr-4' : 'border-l border-foundation-gray pl-4'">
              <span class="v4-mono text-xs">{{ p.code }}</span>
              <b class="text-lg">{{ p.title }}</b>
              <span class="text-sm leading-[1.75]">{{ p.desc }}</span>
            </div>
          </div>
          <figure class="m-0 mt-6">
            <!-- 手機：左右滑動（每張約 72% 寬，露出下一張提示可滑）；平板以上兩張並排 -->
            <ul class="m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto p-0 pb-2 md:grid md:grid-cols-2 md:overflow-visible md:pb-0">
              <li v-for="a in appShots" :key="a.src" class="w-[72%] shrink-0 snap-start md:w-auto">
                <img data-testid="app-shot" :src="a.src" :alt="a.alt" loading="lazy" class="block aspect-[9/15] w-full border border-foundation-blue bg-white object-cover object-top" />
              </li>
            </ul>
            <figcaption class="v4-mono mt-2.5 flex justify-between gap-3 text-xs">{{ t(K + 'app_caption') }}<span class="md:hidden">{{ t('common.v4.swipe_hint') }} →</span></figcaption>
          </figure>
        </div>
        <div class="col-[2/3] bg-paper pb-14 pt-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pt-12">
          <table class="v4-spec text-base">
            <caption class="v4-mono pb-3 text-left text-[13px]">表 B-1　{{ t(K + 't_caption') }}</caption>
            <thead>
              <tr>
                <th scope="col">{{ compare.cols[0] }}</th>
                <th scope="col" class="!text-center">{{ compare.cols[1] }}</th>
                <th scope="col" class="bg-foundation-beige !text-center">{{ compare.cols[2] }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in compare.rows" :key="r.name">
                <th scope="row" class="!font-sans !text-base !font-normal !tracking-normal">{{ r.name }}</th>
                <td class="!text-center"><span aria-hidden="true">{{ r.old ? '●' : '—' }}</span><span class="sr-only">{{ r.old ? t(K + 'yes') : t(K + 'no') }}</span></td>
                <td class="bg-foundation-beige !text-center"><span aria-hidden="true">●</span><span class="sr-only">{{ t(K + 'yes') }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- C 費用說明 -->
    <section v-reveal id="c" class="v4-anchor v4-sec" aria-labelledby="c-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_46.6667%_30%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs md:text-[13px] lg:px-6 lg:py-12">C / {{ t(K + 'idx_c') }}</p>
        <div class="col-[2/3] flex flex-col gap-5 bg-paper pt-4 lg:col-[3/4] lg:px-6 lg:pb-16 lg:pt-12">
          <h2 id="c-t" class="m-0 font-serif text-[30px] font-black leading-[1.4] md:text-[36px] lg:text-[44px]">
            {{ t(K + 'c_title_a') }}<br /><span class="v4-hl">{{ t(K + 'c_title_hl') }}</span>{{ t(K + 'c_title_b') }}
          </h2>
          <p class="m-0 text-base leading-[1.9] md:text-[17px]">{{ t(K + 'c_desc') }}</p>
          <p class="v4-mono m-0 text-[13px] leading-[2]">{{ t(K + 'c_note_1') }}<br />{{ t(K + 'c_note_2') }}</p>
        </div>
        <V4PriceCard
          class="col-[2/3] pb-14 pt-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pb-16 lg:pt-12"
          :product="t(K + 'product')"
          price="200"
          :tel="t(K + 'hotline')"
        />
      </div>
    </section>

    <V4SeeAlso current="tracking" />
    <V4MobileBar />
  </div>
</template>
