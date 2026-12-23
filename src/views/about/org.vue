<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CountUp from '@/components/v4/V4CountUp.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4AboutNav from '@/components/v4/V4AboutNav.vue'
import photoCenter from '@/assets/images/web/emergency1_2.webp'
import photoTeam from '@/assets/images/web/emergency1_3.webp'

const { t, tm, rt } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('about_org.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('about_org.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('about_org.seo.title')),
  description: computed(() => t('about_org.seo.description')),
  ogTitle: computed(() => t('about_org.seo.og_title')),
  ogDescription: computed(() => t('about_org.seo.og_description')),
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('about_org.seo.twitter_title')),
  twitterDescription: computed(() => t('about_org.seo.twitter_description'))
})

const K = 'about_org.v4.'
const list = (key) => tm(K + key).map((o) => (typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v)])) : rt(o)))
const STAT_VALUES = ['about_org.stats.stat1_value', 'about_org.stats.stat2_value', 'about_org.stats.stat3_value', 'about_org.stats.stat4_value']
const stats = computed(() => list('stats').map((label, i) => ({ value: t(STAT_VALUES[i]), label })))
const partners = computed(() => list('partners'))
// 網絡圖節點：桌機依設計稿位置絕對定位（720×540 換算百分比），手機／平板改為中心在上的直列
const NODE_POS = [
  'lg:left-[9.7%] lg:top-[8.9%]',
  'lg:left-[77.8%] lg:top-[8.9%]',
  'lg:left-[2.8%] lg:top-[45.9%]',
  'lg:left-[84.7%] lg:top-[45.9%]',
  'lg:left-[5.6%] lg:top-[83%]',
  'lg:left-[77.8%] lg:top-[83%]',
]
const nodes = computed(() => list('nodes').map((label, i) => ({ label, pos: NODE_POS[i] })))
const STAT_BORDER = ['', 'border-l border-foundation-gray pl-4 lg:pl-6', 'border-t border-foundation-gray pt-6 md:border-l md:border-t-0 md:pl-4 md:pt-0 lg:pl-6', 'border-l border-t border-foundation-gray pl-4 pt-6 md:border-t-0 md:pt-0 lg:pl-6']
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />
    <V4AboutNav current="org" />

    <!-- 標題 -->
    <section class="relative z-[1]" aria-labelledby="ag-h1">
      <div class="v4-grid pb-12 lg:min-h-[520px] lg:content-start lg:pb-16">
        <span class="v4-mono v4-paper col-[2/3] self-start pt-8 text-xs md:col-[2/6] md:pl-6 md:text-[13px] lg:row-start-1 lg:pt-12">10 / {{ t(K + 'section') }} · ORGANIZATION</span>
        <h1 id="ag-h1" class="v4-paper col-[2/3] m-0 mt-4 self-start justify-self-start font-serif text-[48px] font-black leading-[1.15] md:col-[2/6] md:pl-4 md:text-[88px] lg:row-start-2 lg:text-[clamp(88px,8.3vw,120px)]">
          <span class="v4-line"><span>{{ t(K + 'title_1') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms">{{ t(K + 'title_2a') }}<span class="whitespace-nowrap"><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'title_hl') }}</span>{{ t(K + 'title_2b') }}</span></span></span>
        </h1>
        <p class="v4-paper col-[2/3] m-0 mt-8 text-base leading-[1.9] md:col-[3/5] md:pl-4 md:text-[17px] lg:col-[5/6] lg:row-start-3 lg:mt-6">{{ t(K + 'lead') }}</p>
        <div class="v4-paper col-[2/3] mt-10 flex flex-col gap-2 border-t border-foundation-blue pt-5 md:col-[3/5] md:pl-4 lg:col-[6/7] lg:row-[1/4] lg:mt-12 lg:self-start lg:border-t-0 lg:px-6 lg:pt-0">
          <span class="v4-mono text-xs">FOUNDED {{ t(K + 'founded') }}</span>
          <b class="font-serif text-[48px] font-black leading-none md:text-[64px]">1974</b>
          <span class="text-sm leading-[1.8]">{{ t(K + 'founded_text') }}</span>
        </div>
      </div>
    </section>

    <!-- 救援網絡 -->
    <section v-reveal class="v4-sec" aria-labelledby="ag-net">
      <V4CrossRow />
      <div class="v4-grid pb-14 lg:pb-16">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 md:col-[2/7] lg:col-[2/3] lg:row-start-1 lg:px-6 lg:pt-11">
          <span class="v4-mono text-[13px]">N / {{ t(K + 'net_label') }}</span>
          <h2 id="ag-net" class="m-0 font-serif text-[30px] font-black leading-[1.35] lg:text-[22px] xl:text-[26px]">{{ t(K + 'net_title_1') }}<br />{{ t(K + 'net_title_2') }}</h2>
        </div>
        <div class="v4-paper col-[2/3] mt-6 flex flex-col gap-4 md:col-[2/7] lg:col-[3/4] lg:row-start-1 lg:mt-11 lg:px-6">
          <p class="m-0 text-base leading-[1.95] md:text-[17px]">{{ t(K + 'net_a') }}<span class="v4-hl">{{ t(K + 'net_hl') }}</span>{{ t(K + 'net_b') }}</p>
          <p class="m-0 border-t border-foundation-gray pt-3.5 text-[15px] leading-[1.85]"><span class="v4-mono text-xs">N-1　</span>{{ t(K + 'net_f1') }}</p>
          <p class="m-0 border-t border-foundation-gray pt-3.5 text-[15px] leading-[1.85]"><span class="v4-mono text-xs">N-2　</span>{{ t(K + 'net_f2') }}</p>
        </div>
        <figure data-testid="rescue-network" class="relative col-[2/3] m-0 mt-10 md:col-[2/7] lg:col-[4/7] lg:row-start-1 lg:mx-6 lg:mt-10 lg:aspect-[4/3]">
          <svg aria-hidden="true" class="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 720 540" preserveAspectRatio="none" fill="none">
            <g stroke="#60a5fa" stroke-width="2" vector-effect="non-scaling-stroke">
              <polyline points="360,270 360,70 150,70" vector-effect="non-scaling-stroke" /><polyline points="360,70 570,70" vector-effect="non-scaling-stroke" />
              <polyline points="360,270 100,270" vector-effect="non-scaling-stroke" /><polyline points="360,270 620,270" vector-effect="non-scaling-stroke" />
              <polyline points="360,270 360,470 150,470" vector-effect="non-scaling-stroke" /><polyline points="360,470 570,470" vector-effect="non-scaling-stroke" />
            </g>
          </svg>
          <div class="relative flex h-[100px] w-full flex-col items-center justify-center gap-1 bg-foundation-blue text-white md:w-[260px] lg:absolute lg:left-[37.5%] lg:top-[40.7%] lg:w-1/4">
            <span class="v4-mono text-[11px]">24/7 CENTER</span>
            <b class="font-serif text-[22px]">{{ t(K + 'center') }}</b>
          </div>
          <ul class="m-0 ml-6 list-none border-l-2 border-foundation-lightblue p-0 pt-2 md:ml-8 lg:static lg:ml-0 lg:border-0 lg:pt-0">
            <li v-for="n in nodes" :key="n.label" class="relative flex items-center pt-4 lg:absolute lg:pt-0" :class="n.pos">
              <span aria-hidden="true" class="h-0.5 w-6 bg-foundation-lightblue lg:hidden" />
              <span class="whitespace-nowrap border border-foundation-blue bg-paper px-3.5 py-2.5 text-base font-bold">{{ n.label }}</span>
            </li>
          </ul>
          <figcaption class="v4-mono v4-paper mt-6 inline-block text-[11px] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:pr-1.5">DIAGRAM N-0　{{ t(K + 'diagram') }}</figcaption>
        </figure>
        <figure class="col-[2/3] m-0 mt-10 md:col-[2/7] lg:col-[3/7] lg:row-start-2 lg:mt-12 lg:px-6">
          <ul class="m-0 grid list-none grid-cols-2 gap-3 p-0 md:gap-6">
            <li v-for="(src, i) in [photoCenter, photoTeam]" :key="i">
              <img data-testid="org-photo" :src="src" :alt="tm(K + 'photo_alts').map((a) => rt(a))[i]" loading="lazy" class="block aspect-[3/2] w-full border border-foundation-blue object-cover" />
            </li>
          </ul>
          <figcaption class="v4-mono v4-paper mt-2.5 inline-block text-xs">{{ t(K + 'photo_caption') }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- 廣受信賴 -->
    <section v-reveal class="v4-sec" aria-labelledby="ag-trust">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_minmax(0,1fr)_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 lg:px-6">
          <span class="v4-mono text-[13px]">T / {{ t(K + 'trust_label') }}</span>
          <h2 id="ag-trust" class="m-0 font-serif text-[26px] font-black leading-[1.4]">{{ t(K + 'trust_title_1') }}<br class="hidden lg:block" />{{ t(K + 'trust_title_2') }}</h2>
        </div>
        <div class="col-[2/3] grid grid-cols-2 gap-y-0 bg-paper pb-12 pt-8 md:grid-cols-4 lg:col-[3/4] lg:pt-10">
          <div v-for="(s, i) in stats" :key="i" class="flex flex-col gap-2 pb-6 md:pb-0 lg:px-6" :class="STAT_BORDER[i]">
            <span class="v4-mono text-xs">T-0{{ i + 1 }}</span>
            <b class="font-serif text-[40px] font-black leading-none md:text-[48px] lg:text-[72px]"><V4CountUp v-if="i < 2" :value="s.value" /><template v-else>{{ s.value }}</template></b>
            <span class="text-sm md:text-[15px]">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 國內夥伴 -->
    <section v-reveal class="v4-sec" :aria-label="t(K + 'partners_label')">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_46.6667%_30%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">P / {{ t(K + 'partners_label') }}</p>
        <div class="col-[2/3] overflow-x-auto bg-paper pb-8 pt-6 lg:col-[3/4] lg:px-6 lg:pb-14 lg:pt-8">
          <table class="v4-spec text-base md:text-[17px]">
            <caption class="v4-mono pb-3 text-left text-[13px]">{{ t(K + 'table_caption') }} · DOMESTIC PARTNERS</caption>
            <thead><tr><th scope="col" class="w-16">NO.</th><th scope="col">{{ t(K + 'col_unit') }}</th><th scope="col">{{ t(K + 'col_type') }}</th></tr></thead>
            <tbody>
              <tr v-for="(p, i) in partners" :key="p.name">
                <td class="v4-mono">0{{ i + 1 }}</td>
                <td class="font-serif text-xl font-bold md:text-2xl">{{ p.name }}</td>
                <td>{{ p.type }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="col-[2/3] flex flex-col gap-5 bg-paper pb-14 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pt-8">
          <p class="m-0 border-t border-foundation-blue pt-6 font-serif text-[22px] font-bold leading-[1.7] md:text-[26px]">{{ t(K + 'partner_note_a') }}<span class="v4-hl">{{ t(K + 'partner_note_hl') }}</span>{{ t(K + 'partner_note_b') }}</p>
          <RouterLink to="/about-history" class="v4-link self-start">{{ t(K + 'to_history') }} →</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
