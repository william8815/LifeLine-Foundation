<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CountUp from '@/components/v4/V4CountUp.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4SectionIndex from '@/components/v4/V4SectionIndex.vue'
import videoSrc from '@/assets/video/home-care-video.mp4'
import videoPoster from '@/assets/video/home-care-video-poster.webp'
import imgArea from '@/assets/images/web/home-care-area.webp'
import V4SeeAlso from '@/components/v4/V4SeeAlso.vue'
import HomeCareSurvey from '@/components/home-care/HomeCareSurvey.vue'
// images
import imgNurse from '@/assets/images/hero-banner2.jpg'
import homeCare1 from '@/assets/images/services/home-care1.png'
import homeCare1_cn from '@/assets/images/services/home-care1_cn.png'
import homeCare3_1 from '@/assets/images/services/home-care3_1.jpg'
import homeCare3_1_cn from '@/assets/images/services/home-care3_1_cn.png'
import homeCare3_2 from '@/assets/images/services/home-care3_2.jpg'
import homeCare3_3 from '@/assets/images/services/home-care3_3.jpg'
import homeCare3_4 from '@/assets/images/services/home-care3_4.jpg'
import homeCare3_5 from '@/assets/images/services/home-care3_5.jpg'
import homeCare3_6 from '@/assets/images/services/home-care3_6.jpg'
import homeCare3_7 from '@/assets/images/services/home-care3_7.jpg'

const { t, tm, rt, locale } = useI18n()
const isZh_TW = computed(() => locale.value === 'zh-TW')

// SEO Metadata
useHead({
  title: computed(() => t('service_home_care.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('service_home_care.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('service_home_care.seo.title')),
  description: computed(() => t('service_home_care.seo.description')),
  ogTitle: computed(() => t('service_home_care.seo.og_title')),
  ogDescription: computed(() => t('service_home_care.seo.og_description')),
  ogImage: homeCare1,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('service_home_care.seo.twitter_title')),
  twitterDescription: computed(() => t('service_home_care.seo.twitter_description'))
})

const K = 'service_home_care.v4.'
const list = (key) => tm(K + key).map((o) => (typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v)])) : rt(o)))
const index = computed(() => ['a', 'b', 'c', 'd'].map((id) => ({ id, label: t(K + 'idx_' + id) })))
const STAT_VALUES = ['20+', '500+', '15+']
const stats = computed(() => list('stats').map((s, i) => ({ value: STAT_VALUES[i], ...s })))
const regions = computed(() => list('regions'))
const PHOTOS = [homeCare3_2, homeCare3_3, homeCare3_4, homeCare3_5, homeCare3_6, homeCare3_7]
const photos = computed(() => list('photo_alts').map((alt, i) => ({ src: PHOTOS[i], alt })))
const features = computed(() => list('features'))
// 手機一欄、平板兩欄、桌機四欄時的分隔線
const FEATURE_BORDER = ['', 'border-t md:border-l md:border-t-0', 'border-t lg:border-l lg:border-t-0']
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />

    <!-- 標題 -->
    <section class="relative z-[1]" :aria-label="t(K + 'title_1') + t(K + 'title_2')">
      <p aria-hidden="true" class="absolute left-[1.4%] top-20 m-0 hidden font-serif text-[20px] font-bold tracking-[.2em] [writing-mode:vertical-rl] lg:block">{{ t(K + 'vertical') }}</p>
      <div class="v4-grid lg:min-h-[620px] lg:content-start">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-5 text-xs md:col-[2/6] md:pl-6 md:pt-8 md:text-[13px] lg:row-start-1">
          <RouterLink to="/" class="underline underline-offset-4">{{ t('nav.v4.home') }}</RouterLink> / {{ t('nav.v4.partners') }} / S-04 {{ t('nav.service_home_care') }}
        </p>
        <div class="col-[2/3] mt-6 flex flex-col gap-2 md:col-[2/6] md:pl-4 lg:col-[2/5] lg:row-start-2">
          <span class="v4-mono v4-paper self-start text-xs md:pl-2 md:text-[13px]">S-04 / FOR CLINICS · {{ t(K + 'tag') }}</span>
          <h1 class="v4-paper m-0 self-start font-serif text-[52px] font-black leading-[1.1] md:text-[96px] lg:text-[clamp(96px,8.9vw,128px)]">
            <span class="v4-line"><span>{{ t(K + 'title_1') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms">{{ t(K + 'title_2') }}</span></span>
          </h1>
        </div>
        <figure style="--ld: 300ms" class="v4-fade-in col-[2/3] m-0 mt-8 bg-foundation-blue text-white md:col-[2/7] lg:col-[5/7] lg:row-[1/6] lg:mt-10 lg:self-start">
          <img :src="imgNurse" :alt="t(K + 'hero_alt')" class="block h-[240px] w-full object-cover md:h-[360px]" />
          <figcaption class="relative flex flex-wrap items-end justify-between gap-3 px-6 pb-6 pt-5 md:px-7">
            <span aria-hidden="true" class="absolute left-6 right-6 top-0 flex items-center md:left-7 md:right-7"><span class="h-2 w-2 bg-foundation-lightblue" /><span class="h-0.5 flex-1 bg-foundation-lightblue" /></span>
            <span class="mt-3.5 flex flex-col gap-1">
              <span class="v4-mono text-xs">OVER 1,000,000 LIVES PROTECTED</span>
              <b class="font-serif text-[32px] leading-[1.2] md:text-[40px]">{{ t(K + 'hero_big') }}</b>
            </span>
            <span class="v4-mono text-xs md:text-right">{{ t(K + 'hero_note_1') }}<br />{{ t(K + 'hero_note_2') }}</span>
          </figcaption>
        </figure>
        <p class="v4-paper col-[2/3] m-0 mt-8 text-base leading-[1.9] md:col-[3/5] md:pl-4 md:text-lg lg:row-start-3 lg:mt-10">
          {{ t(K + 'lead_a') }}<b class="v4-hl">{{ t(K + 'lead_hl') }}</b>{{ t(K + 'lead_b') }}
        </p>
        <div class="col-[2/3] mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 pb-12 md:col-[3/6] md:pl-4 lg:row-start-4 lg:pb-14">
          <a href="#d" class="inline-flex h-14 items-center gap-3 bg-foundation-blue px-6 text-[17px] font-bold text-white no-underline hover:bg-[#1a3895]">{{ t(K + 'cta') }} <span aria-hidden="true">→</span></a>
          <a href="tel:0287585858" class="v4-link v4-paper">{{ t(K + 'call') }}</a>
        </div>
      </div>
    </section>

    <V4SectionIndex :items="index" mail />

    <!-- A 計畫緣起 -->
    <section id="a" class="v4-anchor relative z-[1]" aria-labelledby="a-t">
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_46.6667%_30%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs md:text-[13px] lg:px-6 lg:pt-12">A / {{ t(K + 'idx_a') }}</p>
        <div class="v4-paper col-[2/3] flex flex-col gap-5 pt-4 lg:col-[3/4] lg:px-6 lg:pb-16 lg:pt-12">
          <h2 id="a-t" class="m-0 font-serif text-[32px] font-black leading-[1.35] md:text-[40px] lg:text-[48px]">{{ t(K + 'a_title_1') }}<br />{{ t(K + 'a_title_2') }}</h2>
          <p class="m-0 text-base leading-[1.95] md:text-[17px]">{{ t(K + 'a_p1') }}</p>
          <p class="m-0 text-base leading-[1.95] md:text-[17px]">{{ t(K + 'a_p2') }}</p>
          <figure class="m-0 mt-4">
            <a :href="isZh_TW ? homeCare1 : homeCare1_cn" target="_blank" rel="noopener" data-testid="zoom-link" class="group block">
              <img :src="isZh_TW ? homeCare1 : homeCare1_cn" :alt="t(K + 'fig_a')" class="block w-full border border-foundation-gray bg-white object-contain" />
              <span class="mt-2.5 flex items-center justify-between gap-3">
                <span class="v4-mono text-xs">FIG A-1 — {{ t(K + 'fig_a') }}</span>
                <span class="v4-mono flex shrink-0 items-center gap-1.5 text-xs font-bold">{{ t('common.v4.zoom') }}<span aria-hidden="true" class="v4-go !h-7 !w-7 !text-sm">↗</span><span class="sr-only">{{ t('common.v4.new_tab_sr') }}</span></span>
              </span>
            </a>
          </figure>
        </div>
        <div class="col-[2/3] bg-paper pb-14 pt-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pb-16 lg:pt-12">
          <blockquote class="m-0 border-t border-foundation-blue pt-6 font-serif text-[20px] font-bold leading-[1.7] md:text-[26px]">
            「{{ t(K + 'quote_a') }}<span class="v4-hl">{{ t(K + 'quote_hl') }}</span>{{ t(K + 'quote_b') }}」
          </blockquote>
        </div>
      </div>
    </section>

    <!-- B 服務實績 -->
    <section v-reveal id="b" class="v4-anchor v4-sec" aria-labelledby="b-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 lg:row-[1/4] lg:px-6 lg:pt-12">
          <span class="v4-mono text-xs md:text-[13px]">B / {{ t(K + 'idx_b') }}</span>
          <h2 id="b-t" class="m-0 font-serif text-2xl font-black leading-[1.45]">{{ t(K + 'b_title_1') }}<br class="hidden lg:block" /> {{ t(K + 'b_title_2') }}<br class="hidden lg:block" />{{ t(K + 'b_title_3') }}</h2>
        </div>
        <div class="col-[2/3] grid grid-cols-3 bg-paper pt-8 lg:col-[3/4] lg:pt-12">
          <div v-for="(s, i) in stats" :key="s.value" class="flex flex-col gap-1.5 lg:px-6" :class="i > 0 ? 'border-l border-foundation-gray pl-3 lg:border-l-0' : ''">
            <span class="v4-mono text-xs">P-0{{ i + 1 }}</span>
            <b class="font-serif text-[36px] font-black leading-none md:text-[64px] lg:text-[96px]"><V4CountUp :value="s.value" /></b>
            <span class="text-sm md:text-[15px]"><b>{{ s.unit }}</b>｜{{ s.label }}</span>
          </div>
        </div>
        <div class="col-[2/3] grid gap-8 bg-paper pt-10 md:grid-cols-2 lg:col-[3/4] lg:gap-0 lg:pt-12">
          <div class="flex flex-col gap-3 lg:px-6">
            <span class="v4-mono text-xs">MAP B-1　{{ t(K + 'map_label') }}</span>
            <!-- 原站服務範圍地圖（534×352）；手機上字小，可點開原圖 -->
            <a :href="imgArea" target="_blank" rel="noopener" data-testid="zoom-link" class="group block">
              <img data-testid="area-map" :src="imgArea" :alt="t(K + 'map_alt')" loading="lazy" class="block aspect-[534/352] w-full border border-foundation-gray bg-white object-contain" />
              <span class="mt-2.5 flex items-center justify-between gap-3">
                <span class="v4-mono text-xs">{{ t(K + 'map_regions') }}：{{ regions.join('・') }}</span>
                <span class="v4-mono flex shrink-0 items-center gap-1.5 text-xs font-bold">{{ t('common.v4.zoom') }}<span aria-hidden="true" class="v4-go !h-7 !w-7 !text-sm">↗</span><span class="sr-only">{{ t('common.v4.new_tab_sr') }}</span></span>
              </span>
            </a>
          </div>
          <div class="flex flex-col gap-3 lg:px-6">
            <span class="v4-mono text-xs">VIDEO B-2　{{ t(K + 'video_label') }}</span>
            <video
              data-testid="home-care-video"
              controls
              controlslist="nodownload"
              preload="none"
              playsinline
              :poster="videoPoster"
              class="block aspect-video w-full border border-foundation-blue bg-black"
            >
              <source :src="videoSrc" type="video/mp4" />
              {{ t(K + 'video_fallback') }}
            </video>
            <p class="m-0 text-sm leading-[1.7]">{{ t(K + 'video_note') }}</p>
          </div>
        </div>
        <div class="col-[2/3] flex flex-col gap-3 bg-paper pb-14 pt-10 lg:col-[3/4] lg:px-6 lg:pb-16">
          <span class="v4-mono text-xs">PHOTO B-3　{{ t(K + 'photos_label') }}</span>
          <ul class="m-0 grid list-none grid-cols-2 gap-px border border-foundation-gray bg-foundation-gray p-0 md:grid-cols-3">
            <li v-for="(ph, i) in photos" :key="i" class="bg-paper">
              <img :src="ph.src" :alt="ph.alt" loading="lazy" class="block aspect-[4/3] w-full object-cover" />
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- C 服務優勢 -->
    <section v-reveal id="c" class="v4-anchor v4-sec" aria-labelledby="c-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs md:text-[13px] lg:px-6 lg:pt-12">C / {{ t(K + 'idx_c') }}</p>
        <div class="col-[2/3] flex flex-col gap-8 bg-paper pb-14 pt-4 lg:col-[3/4] lg:px-6 lg:pb-16 lg:pt-10">
          <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <h2 id="c-t" class="m-0 font-serif text-[52px] font-black leading-[1.05] md:text-[80px] lg:text-[96px]">
              {{ t(K + 'c_title_1') }}<br /><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'c_title_2') }}</span>
            </h2>
            <p class="m-0 max-w-[20em] text-base leading-[1.9] md:text-lg">{{ t(K + 'c_desc') }}</p>
          </div>
          <div class="grid border border-foundation-blue md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.25fr]">
            <div v-for="(f, i) in features" :key="i" class="flex flex-col gap-2.5 border-foundation-blue p-6" :class="FEATURE_BORDER[i]">
              <span class="v4-mono text-xs">V-{{ i + 1 }}</span>
              <b class="font-serif text-2xl">{{ f.title }}</b>
              <span class="text-[15px] leading-[1.8]">{{ f.desc }}</span>
            </div>
            <div class="flex flex-col gap-2.5 bg-foundation-blue p-6 text-white">
              <span class="v4-mono text-xs">EXCELLENCE IN CARE</span>
              <b class="font-serif text-2xl">{{ t(K + 'ex_title') }}</b>
              <span class="text-[15px] leading-[1.8]">{{ t(K + 'ex_desc') }}</span>
            </div>
          </div>
          <figure class="m-0 lg:w-1/2">
            <a :href="isZh_TW ? homeCare3_1 : homeCare3_1_cn" target="_blank" rel="noopener" data-testid="zoom-link" class="group block">
              <img :src="isZh_TW ? homeCare3_1 : homeCare3_1_cn" :alt="t(K + 'fig_c')" loading="lazy" class="block w-full border border-foundation-gray bg-white object-contain" />
              <span class="mt-2.5 flex items-center justify-between gap-3">
                <span class="v4-mono text-xs">FIG C-1 — {{ t(K + 'fig_c') }}</span>
                <span class="v4-mono flex shrink-0 items-center gap-1.5 text-xs font-bold">{{ t('common.v4.zoom') }}<span aria-hidden="true" class="v4-go !h-7 !w-7 !text-sm">↗</span><span class="sr-only">{{ t('common.v4.new_tab_sr') }}</span></span>
              </span>
            </a>
          </figure>
        </div>
      </div>
    </section>

    <!-- D 加盟評估 -->
    <section v-reveal id="d" class="v4-anchor v4-sec" :aria-label="t(K + 'idx_d')">
      <V4CrossRow />
      <HomeCareSurvey />
    </section>

    <V4SeeAlso current="home-care" />
  </div>
</template>
