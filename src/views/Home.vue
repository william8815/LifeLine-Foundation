<script setup>
import { computed } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4Label from '@/components/v4/V4Label.vue'
import V4Button from '@/components/v4/V4Button.vue'
// images
import imgHero from '@/assets/images/hero-banner.jpeg'
import imgEmergency from '@/assets/images/services/emergency2_2.png'
import imgFall from '@/assets/images/services/falldetection1_1.png'
import imgTracking from '@/assets/images/services/tracking1_1.png'
import imgHomeCare from '@/assets/images/hero-banner2.jpg'

const { t, tm, rt } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('home.seo.title')),
  meta: [{ name: 'keywords', content: computed(() => t('home.seo.keywords')) }],
})
useSeoMeta({
  title: computed(() => t('home.seo.title')),
  description: computed(() => t('home.seo.description')),
  ogTitle: computed(() => t('home.seo.og_title')),
  ogDescription: computed(() => t('home.seo.og_description')),
  ogImage: imgHero,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('home.seo.twitter_title')),
  twitterDescription: computed(() => t('home.seo.twitter_description')),
  twitterImage: imgHero,
})

const steps = computed(() => tm('home.v4.steps').map((s) => ({ title: rt(s.title), desc: rt(s.desc) })))
const STAT_VALUES = ['1.2M+', '500+', '20', '1k+']
// 手機 2×2、平板以上一列四格（Tailwind 需要完整 class 字串）
const STAT_CELLS = [
  'col-[2/3] lg:col-[3/4] lg:row-[1/2]',
  'col-[3/4] border-l pl-4 lg:col-[4/5] lg:row-[1/2] lg:pl-3',
  'col-[2/3] lg:col-[5/6] lg:row-[1/2] lg:border-l',
  'col-[3/4] border-l pl-4 lg:col-[6/7] lg:row-[1/2] lg:pl-3',
]
const stats = computed(() => tm('home.v4.stats').map((s, i) => ({ value: STAT_VALUES[i], unit: rt(s.unit), label: rt(s.label) })))
const donateMethods = computed(() => tm('home.v4.donate_methods').map((m) => rt(m)))
</script>

<template>
  <div class="v4-page">
    <V4Guides />

    <!-- 01 主視覺 -->
    <section class="relative z-[1]" :aria-label="t('home.v4.hero_title')">
      <V4CrossRow />
      <p aria-hidden="true" class="absolute left-[1.4%] top-12 m-0 hidden font-serif text-[20px] font-bold tracking-[.2em] [writing-mode:vertical-rl] lg:block">
        {{ t('home.v4.vertical') }}
      </p>
      <p aria-hidden="true" class="v4-mono absolute bottom-10 left-[1.9%] m-0 hidden text-[11px] [writing-mode:vertical-rl] lg:block">25°02′N 121°34′E</p>

      <div class="v4-grid lg:min-h-[780px]">
        <p class="v4-mono v4-paper col-[2/3] m-0 self-start pt-6 text-xs md:col-[2/6] md:pl-6 md:pt-10 md:text-[13px]">
          SHEET 01 — {{ t('home.v4.sheet') }} / HOME<span class="hidden sm:inline">　·　{{ t('home.v4.tagline') }}</span>
        </p>
        <h1 class="col-[2/3] m-0 mt-4 font-serif text-[58px] font-black leading-[1.1] tracking-[-.01em] md:col-[2/6] md:pl-4 md:text-[104px] lg:text-[clamp(120px,12.2vw,176px)]">
          <span class="v4-paper">{{ t('home.v4.hero_title_1') }}</span><br />
          <span class="v4-paper">{{ t('home.v4.hero_title_2a') }}</span><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t('home.v4.hero_title_2b') }}</span><span class="v4-paper">{{ t('home.v4.hero_title_2c') }}</span>
        </h1>
        <p class="v4-paper col-[2/3] m-0 mt-6 text-base leading-[1.9] md:col-[3/5] md:mt-8 md:pl-4 md:text-lg">
          {{ t('home.v4.hero_desc') }}
        </p>
        <p aria-hidden="true" class="col-[5/6] m-0 mt-8 hidden items-center gap-2.5 self-start pl-4 lg:flex">
          <span class="h-px w-10 shrink-0 bg-foundation-blue" /><span class="v4-mono v4-paper text-[13px]">{{ t('home.v4.hero_note') }}</span>
        </p>
        <div class="col-[2/3] mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 md:col-[3/6] md:pb-12 md:pl-4">
          <V4Button to="/service-risk-check" variant="blue" arrow class="w-full md:w-auto">{{ t('home.v4.hero_cta') }}</V4Button>
          <a href="#services" class="v4-link v4-paper">{{ t('home.v4.hero_more') }}</a>
        </div>
        <figure class="col-[2/-1] m-0 ml-[26%] mt-10 md:col-[6/8] md:row-[1/6] md:ml-0 md:mt-0">
          <img :src="imgHero" :alt="t('home.v4.hero_img_alt')" class="block h-[360px] w-full object-cover [object-position:58%_center] md:h-[560px] lg:h-[640px]" />
          <figcaption class="v4-mono v4-paper px-0 pb-6 pt-3 text-xs leading-[1.8] md:px-4">
            {{ t('home.v4.hero_fig') }}<br />{{ t('home.v4.hero_fig_2') }}
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- 02 運作方式 -->
    <section class="v4-sec" aria-labelledby="how-t">
      <V4CrossRow />
      <div class="v4-grid pb-12 pt-10 lg:min-h-[420px] lg:pb-0 lg:pt-0">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 self-start md:col-[2/7] lg:col-[2/3] lg:px-6 lg:pt-11">
          <V4Label index="02" :text="t('home.v4.how_label')" />
          <h2 id="how-t" class="m-0 font-serif text-[28px] font-black leading-[1.35] md:text-[30px]">
            {{ t('home.v4.how_title_1') }}<br class="hidden lg:block" />{{ t('home.v4.how_title_2') }}
          </h2>
          <p class="m-0 text-[15px] leading-[1.8]">{{ t('home.v4.how_desc') }}</p>
        </div>
        <ol class="relative col-[2/3] m-0 mt-8 grid list-none gap-4 p-0 pl-6 md:col-[2/7] md:pl-10 lg:col-[3/8] lg:mt-0 lg:pr-12 lg:grid-cols-4 lg:gap-14 lg:py-[60px] lg:pl-6">
          <span aria-hidden="true" class="absolute bottom-6 left-[3px] top-6 w-0.5 bg-foundation-lightblue md:left-4 lg:hidden" />
          <li
            v-for="(step, i) in steps"
            :key="i"
            class="v4-node relative self-start"
            :class="i % 2 === 1 ? 'lg:mt-[150px]' : ''"
          >
            <span aria-hidden="true" class="absolute left-[-25px] top-6 h-2 w-2 bg-foundation-lightblue md:left-[-28px] lg:hidden" />
            <span class="v4-mono text-xs">{{ String.fromCharCode(65 + i) }} · STEP 0{{ i + 1 }}</span>
            <b class="font-serif text-[22px]">{{ step.title }}</b>
            <span class="text-sm leading-[1.7]">{{ step.desc }}</span>
            <svg
              v-if="i < steps.length - 1"
              aria-hidden="true"
              class="absolute left-full hidden lg:block"
              :class="i % 2 === 0 ? 'top-[58px]' : 'top-[-92px]'"
              width="56" height="158" viewBox="0 0 56 158" fill="none"
            >
              <polyline :points="i % 2 === 0 ? '0,4 28,4 28,154 56,154' : '0,154 28,154 28,4 56,4'" stroke="#60a5fa" stroke-width="2" />
              <rect x="24" :y="i % 2 === 0 ? 0 : 150" width="8" height="8" fill="#60a5fa" />
              <rect x="24" :y="i % 2 === 0 ? 150 : 0" width="8" height="8" fill="#60a5fa" />
            </svg>
          </li>
        </ol>
      </div>
    </section>

    <!-- 03 四項服務 -->
    <section id="services" class="v4-sec v4-anchor" aria-labelledby="svc-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_33.3333%_25%_23.3333%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pb-6 pt-10 lg:row-[1/3] lg:px-6 lg:pt-11">
          <V4Label index="03" :text="t('home.v4.svc_label')" />
          <h2 id="svc-t" class="m-0 font-serif text-[30px] font-black leading-[1.35] md:text-[34px]">
            {{ t('home.v4.svc_title_1') }}<br class="hidden lg:block" />{{ t('home.v4.svc_title_2') }}
          </h2>
          <p class="m-0 text-[15px] leading-[1.8]">{{ t('home.v4.svc_desc') }}</p>
        </div>

        <article class="group col-[2/3] flex flex-col gap-4 border-t border-foundation-gray bg-paper py-10 lg:col-[3/4] lg:row-[1/3] lg:px-8 lg:pt-11 lg:border-t-0 lg:pb-12">
          <span class="v4-mono text-xs">S-01 / EMERGENCY · {{ t('home.v4.s1_tag') }}</span>
          <h3 class="m-0 font-serif text-[36px] font-black leading-[1.2] lg:text-[48px]"><span class="group-hover:bg-foundation-beige">{{ t('home.v4.s1_title') }}</span></h3>
          <p class="m-0 text-base leading-[1.85]">{{ t('home.v4.s1_desc') }}</p>
          <div>
            <img :src="imgEmergency" :alt="t('home.v4.s1_img_alt')" class="block h-[240px] w-full bg-black object-cover md:h-[360px]" />
            <div class="v4-dim v4-mono"><span>{{ t('home.v4.s1_dim') }}</span></div>
          </div>
          <p class="v4-mono m-0 text-[13px] leading-[1.9]">{{ t('home.v4.s1_note_1') }}<br />{{ t('home.v4.s1_note_2') }}</p>
          <RouterLink to="/service-emergency" class="v4-link self-start">{{ t('home.v4.s1_more') }}</RouterLink>
        </article>

        <article class="group col-[2/3] flex border-t border-foundation-gray bg-paper lg:col-[4/6] lg:row-[1/2] lg:border-b lg:border-l lg:border-t-0">
          <img :src="imgFall" :alt="t('home.v4.s2_img_alt')" class="block w-[34%] shrink-0 border-r border-foundation-gray bg-white object-contain lg:min-h-[340px] lg:w-[300px]" />
          <div class="flex flex-1 flex-col gap-3.5 px-5 py-8 md:px-8 lg:pb-9 lg:pt-11">
            <span class="v4-mono text-xs">S-02 / FALL DETECTION · {{ t('home.v4.s2_tag') }}</span>
            <h3 class="m-0 font-serif text-[26px] font-black leading-[1.2] lg:text-[40px]"><span class="group-hover:bg-foundation-beige">{{ t('home.v4.s2_title') }}</span></h3>
            <p class="m-0 text-base leading-[1.85]">{{ t('home.v4.s2_desc') }}</p>
            <p class="m-0 text-[15px] leading-[1.9]"><span class="v4-hl font-bold">{{ t('home.v4.s2_subsidy') }}</span>　{{ t('home.v4.s2_subsidy_desc') }}</p>
            <RouterLink to="/service-fall-detection" class="v4-link self-start">{{ t('home.v4.s2_more') }}</RouterLink>
          </div>
        </article>

        <article class="group col-[2/3] flex flex-col gap-3.5 border-t border-foundation-gray bg-paper py-9 lg:col-[4/5] lg:px-8 lg:row-[2/3] lg:border-l lg:border-r lg:border-t-0 lg:pb-11">
          <span class="v4-mono text-xs">S-03 / TRACKING · {{ t('home.v4.s3_tag') }}</span>
          <h3 class="m-0 font-serif text-[26px] font-black leading-[1.2] lg:text-[32px]"><span class="group-hover:bg-foundation-beige">{{ t('home.v4.s3_title') }}</span></h3>
          <img :src="imgTracking" :alt="t('home.v4.s3_img_alt')" class="block h-[200px] w-full bg-white object-contain" />
          <p class="m-0 text-[15px] leading-[1.85]">{{ t('home.v4.s3_desc') }}</p>
          <RouterLink to="/service-tracking" class="v4-link self-start">{{ t('home.v4.s3_more') }}</RouterLink>
        </article>

        <article class="col-[1/-1] flex flex-col bg-foundation-blue text-white md:col-[2/3] lg:col-[5/6] lg:row-[2/3]">
          <img :src="imgHomeCare" :alt="t('home.v4.s4_img_alt')" class="block h-[200px] w-full object-cover" />
          <div class="flex flex-col gap-3 px-7 pb-10 pt-7">
            <div aria-hidden="true" class="flex items-center"><span class="h-2 w-2 bg-foundation-lightblue" /><span class="h-0.5 flex-1 bg-foundation-lightblue" /></div>
            <span class="v4-mono text-xs">S-04 / FOR CLINICS · {{ t('home.v4.s4_tag') }}</span>
            <h3 class="m-0 font-serif text-[32px] font-black leading-[1.2]">{{ t('home.v4.s4_title') }}</h3>
            <p class="m-0 text-[15px] leading-[1.85]">{{ t('home.v4.s4_desc') }}</p>
            <RouterLink to="/service-home-care" class="v4-link self-start hover:text-foundation-blue">{{ t('home.v4.s4_more') }}</RouterLink>
          </div>
        </article>
      </div>
    </section>

    <!-- 04 數據 -->
    <section class="v4-sec" aria-labelledby="num-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_repeat(4,minmax(0,20.4167%))]">
        <div class="v4-paper col-[2/4] flex flex-col gap-3.5 py-10 lg:col-[2/3] lg:row-[1/3] lg:px-6">
          <V4Label index="04" :text="t('home.v4.num_label')" />
          <h2 id="num-t" class="m-0 font-serif text-[28px] font-black leading-[1.4] md:text-[30px]">
            {{ t('home.v4.num_title_1') }}<br class="hidden lg:block" />{{ t('home.v4.num_title_2') }}<br class="hidden lg:block" />{{ t('home.v4.num_title_3') }}
          </h2>
        </div>
        <div
          v-for="(s, i) in stats"
          :key="s.value"
          class="flex flex-col gap-2 border-t border-foundation-gray bg-paper py-7 lg:border-t-0 lg:px-6 lg:py-9"
          :class="STAT_CELLS[i]"
        >
          <span class="v4-mono text-xs">D-0{{ i + 1 }}</span>
          <b class="font-serif text-[44px] font-bold leading-none md:text-[clamp(40px,5.2vw,80px)]">{{ s.value }}</b>
          <span class="text-base"><b>{{ s.unit }}</b>｜{{ s.label }}</span>
        </div>
        <blockquote class="col-[2/4] m-0 flex flex-col gap-3.5 border-t border-foundation-gray bg-paper py-10 lg:col-[3/7] lg:pb-12 lg:pl-6 lg:pr-[72px]">
          <p class="m-0 font-serif text-[20px] font-bold leading-[1.85] md:text-[26px]">「<span class="v4-hl">{{ t('home.v4.quote_hl') }}</span>{{ t('home.v4.quote_rest') }}」</p>
          <span class="v4-mono text-[13px]">{{ t('home.v4.quote_src') }}</span>
        </blockquote>
      </div>
    </section>

    <!-- 05 緊急 × 06 捐款 -->
    <section id="donate" class="v4-sec" :aria-label="t('home.v4.donate_label')">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_46.6667%_48.3333%]">
        <div class="col-[2/3] flex flex-col gap-5 bg-paper py-12 lg:pb-14 lg:pl-6 lg:pr-12">
          <V4Label index="05" :text="t('home.v4.sos_label')" />
          <h2 class="m-0 font-serif text-[32px] font-black leading-[1.35] lg:text-[44px]">
            {{ t('home.v4.sos_title_1') }}<br />{{ t('home.v4.sos_title_2') }}
          </h2>
          <a href="tel:0287585858" class="flex flex-col gap-1 bg-foundation-orange px-7 py-6 text-white no-underline hover:bg-[#d45f00]">
            <b class="text-[20px]">{{ t('home.v4.sos_call') }}</b>
            <b class="text-[clamp(34px,3.9vw,56px)] leading-[1.15] tracking-[.02em]">(02) 87585858</b>
          </a>
          <p class="m-0 text-base leading-[1.85]">
            {{ t('home.v4.sos_desc') }}<RouterLink to="/service-risk-check" class="font-bold underline underline-offset-[5px]">{{ t('home.v4.sos_check') }}</RouterLink>
          </p>
        </div>
        <div class="relative col-[2/3] flex flex-col gap-5 border-t border-foundation-gray bg-paper py-12 lg:col-[3/4] lg:border-l lg:border-t-0 lg:pb-14 lg:pl-10 lg:pr-[72px]">
          <span aria-hidden="true" class="absolute left-[-1px] top-14 hidden h-[150px] w-0.5 bg-foundation-lightblue lg:block" />
          <span aria-hidden="true" class="absolute left-[-4px] top-[202px] hidden h-2 w-2 bg-foundation-lightblue lg:block" />
          <V4Label index="06" :text="t('home.v4.donate_label')" />
          <h2 class="m-0 font-serif text-[30px] font-black leading-[1.45] lg:text-[40px]">
            {{ t('home.v4.donate_title_1') }}<br />{{ t('home.v4.donate_title_2') }}<span class="v4-hl">{{ t('home.v4.donate_title_hl') }}</span>{{ t('home.v4.donate_title_3') }}
          </h2>
          <p class="m-0 text-base leading-[1.85]">{{ t('home.v4.donate_desc') }}</p>
          <ul class="v4-mono m-0 flex list-none flex-wrap gap-2 p-0">
            <li v-for="m in donateMethods" :key="m" class="border border-foundation-gray px-3.5 py-2.5 text-sm">{{ m }}</li>
          </ul>
          <V4Button to="/donate" variant="orange" arrow class="self-start !min-h-[64px] !px-8 !text-[22px]">{{ t('home.v4.donate_cta') }}</V4Button>
        </div>
      </div>
    </section>
  </div>
</template>
