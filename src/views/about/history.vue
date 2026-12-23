<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4AboutNav from '@/components/v4/V4AboutNav.vue'

const { t, tm, rt } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('about_history.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('about_history.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('about_history.seo.title')),
  description: computed(() => t('about_history.seo.description')),
  ogTitle: computed(() => t('about_history.seo.og_title')),
  ogDescription: computed(() => t('about_history.seo.og_description')),
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('about_history.seo.twitter_title')),
  twitterDescription: computed(() => t('about_history.seo.twitter_description'))
})

const K = 'about_history.v4.'
const timeline = computed(() => [
  { yearKey: 'about_history.timeline.item1_year', titleKey: 'about_history.timeline.item1_title', type: 'award' },
  { yearKey: 'about_history.timeline.item2_year', titleKey: 'about_history.timeline.item2_title', type: 'award' },
  { yearKey: 'about_history.timeline.item3_year', titleKey: 'about_history.timeline.item3_title', type: 'award' },
  { yearKey: 'about_history.timeline.item4_year', titleKey: 'about_history.timeline.item4_title', type: 'award' },
  { yearKey: 'about_history.timeline.item5_year', titleKey: 'about_history.timeline.item5_title', type: 'academic' },
  { yearKey: 'about_history.timeline.item6_year', titleKey: 'about_history.timeline.item6_title', type: 'academic' },
  { yearKey: 'about_history.timeline.item7_year', titleKey: 'about_history.timeline.item7_title', type: 'award' },
  { yearKey: 'about_history.timeline.item8_year', titleKey: 'about_history.timeline.item8_title', type: 'award' },
  { yearKey: 'about_history.timeline.item9_year', titleKey: 'about_history.timeline.item9_title', type: 'award' }
])
const items = computed(() =>
  timeline.value.map((it, i) => ({
    year: t(it.yearKey).replace('-', '–'),
    title: t(it.titleKey),
    kind: t(K + (it.type === 'academic' ? 'kind_case' : 'kind_award')),
    code: 'H-0' + (timeline.value.length - i),
  })),
)
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />
    <V4AboutNav current="history" />

    <!-- 標題 -->
    <section class="relative z-[1]" aria-labelledby="ah-h1">
      <div class="v4-grid pb-12 lg:min-h-[460px] lg:content-start lg:pb-16">
        <span class="v4-mono v4-paper col-[2/3] self-start pt-8 text-xs md:col-[2/6] md:pl-6 md:text-[13px] lg:row-start-1 lg:pt-12">11 / {{ t(K + 'section') }} · HONORS &amp; MILESTONES</span>
        <h1 id="ah-h1" class="v4-paper col-[2/3] m-0 mt-4 self-start justify-self-start font-serif text-[52px] font-black leading-[1.12] md:col-[2/6] md:pl-4 md:text-[96px] lg:row-start-2 lg:text-[clamp(96px,8.9vw,128px)]">
          <span class="v4-line"><span>{{ t(K + 'title_1') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms"><span class="whitespace-nowrap"><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'title_hl') }}</span>{{ t(K + 'title_2b') }}</span></span></span>
        </h1>
        <p class="v4-paper col-[2/3] m-0 mt-8 text-base leading-[1.9] md:col-[3/5] md:pl-4 md:text-[17px] lg:col-[5/6] lg:row-start-3 lg:mt-6">{{ t(K + 'lead') }}</p>
        <div class="v4-paper col-[2/3] mt-10 flex flex-col gap-1.5 border-t border-foundation-blue pt-5 md:col-[3/5] md:pl-4 lg:col-[6/7] lg:row-[1/4] lg:mt-12 lg:self-start lg:border-t-0 lg:px-6 lg:pt-0">
          <span class="v4-mono text-xs">SPAN {{ t(K + 'span') }}</span>
          <b class="font-serif text-[40px] font-black leading-[1.1] md:text-[48px]">1991<br />—2008</b>
          <span class="text-sm">{{ t(K + 'span_note') }}</span>
        </div>
      </div>
    </section>

    <!-- 時間軸 -->
    <section v-reveal class="v4-sec" aria-label="TIMELINE">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-2.5 pt-10 lg:px-6">
          <span class="v4-mono text-[13px]">TIMELINE</span>
          <span class="text-sm leading-[1.8]">{{ t(K + 'order_note') }}</span>
        </div>
        <div class="relative col-[2/3] bg-paper pb-14 pl-8 pt-4 md:pl-12 lg:col-[3/4] lg:pl-14 lg:pr-6 lg:pt-6">
          <span aria-hidden="true" class="absolute bottom-14 left-[3px] top-10 w-0.5 bg-foundation-lightblue md:left-[19px] lg:left-[27px]" />
          <ol data-testid="timeline" class="m-0 list-none p-0">
            <li
              v-for="(it, i) in items"
              :key="it.code"
              v-reveal="{ delay: (i % 3) * 90 }"
              class="relative grid gap-x-7 gap-y-2 py-6 md:grid-cols-[180px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)_150px] lg:items-baseline"
              :class="i ? 'border-t border-foundation-gray' : ''"
            >
              <span aria-hidden="true" class="absolute -left-[33px] top-[38px] h-[9px] w-[9px] bg-foundation-blue md:-left-[33px] lg:-left-[33px]" />
              <span class="font-serif text-[40px] font-black leading-none md:text-[48px] lg:text-[56px]">{{ it.year }}</span>
              <span class="font-serif text-xl font-bold leading-[1.55] md:text-2xl"><span :class="i === 0 ? 'v4-hl' : ''">{{ it.title }}</span></span>
              <span class="v4-mono text-xs md:col-start-2 lg:col-start-auto">{{ it.kind }} · {{ it.code }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- 結語 -->
    <section class="relative z-[1] bg-foundation-blue text-white" aria-labelledby="ah-end">
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono col-[2/3] m-0 pt-10 text-[13px] lg:px-6 lg:pt-12">CONCLUSION</p>
        <div class="col-[2/3] flex flex-col gap-8 pb-14 pt-6 lg:col-[3/4] lg:flex-row lg:items-end lg:justify-between lg:px-6 lg:pt-10">
          <div class="flex flex-col gap-3.5">
            <h2 id="ah-end" class="m-0 font-serif text-[36px] font-black leading-[1.25] md:text-[56px]">{{ t(K + 'end_title_1') }}<br />{{ t(K + 'end_title_2') }}</h2>
            <p class="m-0 text-base leading-[1.9] md:text-[17px]">{{ t(K + 'end_text') }}</p>
          </div>
          <RouterLink to="/service-emergency" class="inline-flex h-14 shrink-0 items-center self-start bg-paper px-7 text-[17px] font-bold text-foundation-blue no-underline hover:bg-foundation-beige lg:self-auto">{{ t(K + 'end_cta') }} →</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
