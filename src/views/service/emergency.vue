<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4SectionIndex from '@/components/v4/V4SectionIndex.vue'
import V4Steps from '@/components/v4/V4Steps.vue'
import V4Faq from '@/components/v4/V4Faq.vue'
import V4SeeAlso from '@/components/v4/V4SeeAlso.vue'
import V4MobileBar from '@/components/v4/V4MobileBar.vue'
// images
import emergency2_1 from '@/assets/images/services/emergency2_1.png'
import emergency2_2 from '@/assets/images/services/emergency2_2.png'

const { t, tm, rt } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('service_emergency.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('service_emergency.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('service_emergency.seo.title')),
  description: computed(() => t('service_emergency.seo.description')),
  ogTitle: computed(() => t('service_emergency.seo.og_title')),
  ogDescription: computed(() => t('service_emergency.seo.og_description')),
  ogImage: emergency2_1,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('service_emergency.seo.twitter_title')),
  twitterDescription: computed(() => t('service_emergency.seo.twitter_description'))
})
const K = 'service_emergency.v4.'
const list = (key) => tm(K + key).map((o) => (typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v)])) : rt(o)))
const index = computed(() => ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, label: t(K + 'idx_' + id) })))
const steps = computed(() => list('steps').map((s, i) => ({ code: `B-${i + 1}`, ...s })))
const t1 = computed(() => ({ cols: list('t1_cols'), rows: list('t1_rows') }))
const t2 = computed(() => ({ cols: list('t2_cols'), rows: list('t2_rows') }))
const faq = computed(() => list('faq'))
</script>

<template>
  <div class="v4-page">
    <V4Guides />

    <!-- 標題 -->
    <section class="relative z-[1]" :aria-label="t(K + 'title_1') + t(K + 'title_2')">
      <p aria-hidden="true" class="absolute left-[1.4%] top-20 m-0 hidden font-serif text-[20px] font-bold tracking-[.2em] [writing-mode:vertical-rl] lg:block">{{ t(K + 'vertical') }}</p>
      <div class="v4-grid lg:min-h-[640px] lg:content-start">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-5 text-xs md:col-[2/6] md:pl-6 md:pt-8 md:text-[13px] lg:row-start-1">
          <RouterLink to="/" class="underline underline-offset-4">{{ t('nav.v4.home') }}</RouterLink> / {{ t(K + 'crumb_services') }} / S-01 {{ t('nav.service_emergency') }}
        </p>
        <div class="col-[2/3] mt-6 flex flex-col gap-2 md:col-[2/6] md:pl-4 lg:col-[2/5] lg:row-start-2">
          <span class="v4-mono v4-paper self-start text-xs md:pl-2 md:text-[13px]">S-01 / EMERGENCY · {{ t(K + 'tag') }}</span>
          <h1 class="v4-paper m-0 self-start font-serif text-[52px] font-black leading-[1.1] md:text-[96px] lg:text-[clamp(96px,8.9vw,128px)]">
            {{ t(K + 'title_1') }}<br />{{ t(K + 'title_2') }}
          </h1>
        </div>
        <figure class="col-[2/3] m-0 mt-8 md:col-[2/7] lg:col-[5/7] lg:row-[1/6] lg:mt-10 lg:pl-6">
          <img :src="emergency2_1" :alt="t(K + 'img_alt')" class="block h-[260px] w-full bg-black object-cover md:h-[420px] lg:h-[460px]" />
          <div class="v4-dim v4-mono"><span>{{ t(K + 'img_dim') }}</span></div>
          <figcaption class="v4-mono v4-paper mt-2.5 text-xs">{{ t(K + 'fig') }}</figcaption>
        </figure>
        <p class="v4-paper col-[2/3] m-0 mt-8 text-base leading-[1.9] md:col-[3/5] md:pl-4 md:text-lg lg:row-start-3 lg:mt-10">
          {{ t(K + 'lead_a') }}<span class="v4-hl">{{ t(K + 'lead_hl') }}</span>{{ t(K + 'lead_b') }}
        </p>
        <div class="col-[2/3] mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 pb-12 md:col-[3/6] md:pl-4 lg:row-start-4 lg:pb-14">
          <a href="tel:0287585858" class="inline-flex h-14 items-center bg-foundation-orange px-6 text-[19px] font-bold text-white no-underline hover:bg-[#d45f00]">{{ t(K + 'consult') }}</a>
          <RouterLink to="/service-risk-check" class="v4-link v4-paper">{{ t(K + 'check') }}</RouterLink>
        </div>
      </div>
    </section>

    <V4SectionIndex :items="index" tel />

    <!-- A 認識系統 -->
    <section id="a" class="v4-anchor relative z-[1] v4-grid">
      <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs md:col-[2/7] md:px-0 md:text-[13px] lg:col-[2/3] lg:px-6 lg:pt-12">A / {{ t(K + 'idx_a') }}</p>
      <div class="v4-paper col-[2/3] flex flex-col gap-6 pb-14 pt-4 md:col-[2/7] lg:col-[3/7] lg:px-6 lg:pb-16 lg:pt-12">
        <p class="m-0 max-w-[18em] font-serif text-[30px] font-black leading-[1.45] md:text-[40px] lg:text-[48px]">
          {{ t(K + 'a_title_a') }}<span class="v4-hl">{{ t(K + 'a_title_hl') }}</span>{{ t(K + 'a_title_b') }}
        </p>
        <p class="m-0 max-w-[40em] text-base leading-[1.95] md:text-lg">{{ t(K + 'a_desc') }}</p>
      </div>
    </section>

    <!-- B 運作方式 -->
    <section id="b" class="v4-anchor v4-sec" :aria-labelledby="'b-t'">
      <V4CrossRow />
      <div class="v4-grid pb-12 pt-10 lg:min-h-[420px] lg:pb-0 lg:pt-0">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 self-start md:col-[2/7] lg:col-[2/3] lg:px-6 lg:pt-11">
          <span class="v4-mono text-xs md:text-[13px]">B / {{ t(K + 'idx_b') }}</span>
          <h2 id="b-t" class="m-0 font-serif text-[28px] font-black leading-[1.35] md:text-[30px]">{{ t(K + 'b_title_1') }}<br class="hidden lg:block" />{{ t(K + 'b_title_2') }}</h2>
        </div>
        <V4Steps class="col-[2/3] mt-8 md:col-[2/7] lg:col-[3/8] lg:mt-0 lg:pr-12" :steps="steps" />
      </div>
    </section>

    <!-- C 裝置規格 -->
    <section id="c" class="v4-anchor v4-sec" aria-labelledby="c-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_33.3333%_43.3333%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 lg:px-6 lg:py-12">
          <span class="v4-mono text-xs md:text-[13px]">C / {{ t(K + 'idx_c') }}</span>
          <h2 id="c-t" class="m-0 font-serif text-[28px] font-black leading-[1.35] md:text-[30px]">
            {{ t(K + 'c_title_1') }}<br class="hidden lg:block" />{{ t(K + 'c_title_2') }}<br class="hidden lg:block" />{{ t(K + 'c_title_3') }}
          </h2>
        </div>
        <div class="col-[2/3] flex flex-col gap-3 bg-paper pt-8 lg:col-[3/4] lg:px-6 lg:py-12">
          <img :src="emergency2_2" :alt="t(K + 'phone_alt')" class="block h-[220px] w-full bg-white object-contain md:h-[300px]" />
          <div class="v4-dim v4-mono"><span>{{ t(K + 'phone_dim') }}</span></div>
          <p class="m-0 mt-2 text-[15px] leading-[1.85]">{{ t(K + 'phone_desc') }}</p>
        </div>
        <div class="col-[2/3] bg-paper pb-12 pt-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pb-14 lg:pt-12">
          <div class="overflow-x-auto">
            <table class="v4-spec">
              <caption class="v4-mono pb-3 text-left text-[13px]">表 C-1　{{ t(K + 't1_caption') }}</caption>
              <thead><tr><th v-for="c in t1.cols" :key="c" scope="col">{{ c }}</th></tr></thead>
              <tbody>
                <tr v-for="r in t1.rows" :key="r.name">
                  <th scope="row" class="whitespace-nowrap !font-serif !text-[20px] !font-bold !tracking-normal">{{ r.name }}</th>
                  <td>{{ r.use }}</td>
                  <td class="v4-mono text-[13px]">{{ r.spec }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-9 overflow-x-auto">
            <table class="v4-spec">
              <caption class="v4-mono pb-3 text-left text-[13px]">表 C-2　{{ t(K + 't2_caption') }}</caption>
              <thead><tr><th v-for="c in t2.cols" :key="c" scope="col">{{ c }}</th></tr></thead>
              <tbody>
                <tr v-for="r in t2.rows" :key="r.name">
                  <th scope="row" class="whitespace-nowrap !font-serif !text-[20px] !font-bold !tracking-normal">{{ r.name }}</th>
                  <td>{{ r.use }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- D 服務費用 -->
    <section id="d" class="v4-anchor v4-sec" aria-labelledby="d-t">
      <V4CrossRow />
      <div class="v4-grid">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs md:col-[2/7] md:text-[13px] lg:col-[2/3] lg:px-6 lg:pt-12">D / {{ t(K + 'idx_d') }}</p>
        <div class="col-[2/3] grid items-start gap-8 bg-paper pb-14 pt-4 md:col-[2/7] lg:col-[3/7] lg:grid-cols-2 lg:gap-12 lg:px-6 lg:pb-16 lg:pt-12">
          <div class="flex flex-col gap-5">
            <h2 id="d-t" class="m-0 font-serif text-[28px] font-black leading-[1.4] md:text-[36px] lg:text-[clamp(32px,3.05vw,44px)]">
              {{ t(K + 'd_title_a') }}<br /><span class="v4-hl">{{ t(K + 'd_title_hl') }}</span>
            </h2>
            <p class="m-0 text-base leading-[1.9] md:text-[17px]">{{ t(K + 'd_desc') }}</p>
          </div>
          <div class="flex flex-col border border-foundation-blue">
            <div class="flex items-baseline gap-4 border-b border-foundation-blue px-5 py-5 md:px-6">
              <span class="v4-mono text-xs">NOTE</span><b class="text-base md:text-[17px]">{{ t(K + 'd_note') }}</b>
            </div>
            <a href="tel:0287585858" class="flex flex-col bg-foundation-orange px-5 py-5 text-white no-underline hover:bg-[#d45f00] md:px-6">
              <b class="text-[19px]">{{ t(K + 'd_call') }}</b>
              <b class="text-[32px] leading-[1.2] md:text-[40px]">(02) 87585858</b>
            </a>
            <a href="mailto:foundation@lifeline.net.tw" class="break-all px-5 py-[18px] text-base underline-offset-[5px] md:px-6">
              <span class="v4-mono mr-3 text-xs">MAIL</span>foundation@lifeline.net.tw
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- E 常見問題 -->
    <section id="e" class="v4-anchor v4-sec" aria-labelledby="e-t">
      <V4CrossRow />
      <div class="v4-grid">
        <h2 id="e-t" class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs font-normal md:col-[2/7] md:text-[13px] lg:col-[2/3] lg:px-6 lg:pt-12">E / {{ t(K + 'idx_e') }}</h2>
        <V4Faq prefix="E" :items="faq" class="v4-paper col-[2/3] pb-12 pt-2 md:col-[2/7] lg:col-[3/7] lg:px-6 lg:pb-14 lg:pt-8" />
      </div>
    </section>

    <V4SeeAlso current="emergency" />
    <V4MobileBar />
  </div>
</template>
