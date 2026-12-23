<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4AboutNav from '@/components/v4/V4AboutNav.vue'
import photoCare from '@/assets/images/web/emergency1_4.webp'

const { t, tm, rt } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('about_origin.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('about_origin.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('about_origin.seo.title')),
  description: computed(() => t('about_origin.seo.description')),
  ogTitle: computed(() => t('about_origin.seo.og_title')),
  ogDescription: computed(() => t('about_origin.seo.og_description')),
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('about_origin.seo.twitter_title')),
  twitterDescription: computed(() => t('about_origin.seo.twitter_description'))
})

const K = 'about_origin.v4.'
const list = (key) => tm(K + key).map((o) => (typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v)])) : rt(o)))
const paras = computed(() => list('paras'))
const pillars = computed(() => [
  { code: 'P-1 · EMERGENCY', title: t('about_origin.pillars.emergency.title'), desc: t('about_origin.pillars.emergency.description'), to: '/service-emergency', link: t(K + 'p1_link') },
  { code: 'P-2 · COMMUNITY', title: t('about_origin.pillars.community.title'), desc: t('about_origin.pillars.community.description'), to: '/links', link: t(K + 'p2_link') },
])
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />
    <V4AboutNav current="origin" />

    <!-- 標題 -->
    <section class="relative z-[1]" aria-labelledby="ao-h1">
      <p aria-hidden="true" class="absolute left-[1.4%] top-12 m-0 hidden font-serif text-[20px] font-bold tracking-[.2em] [writing-mode:vertical-rl] lg:block">{{ t(K + 'vertical') }}</p>
      <div class="v4-grid pb-12 lg:min-h-[560px] lg:content-start lg:pb-16">
        <span class="v4-mono v4-paper col-[2/3] self-start pt-8 text-xs md:col-[2/6] md:pl-6 md:text-[13px] lg:row-start-1 lg:pt-12">09 / {{ t(K + 'section') }} · OUR VISION</span>
        <h1 id="ao-h1" class="v4-paper col-[2/3] m-0 mt-4 self-start justify-self-start font-serif text-[52px] font-black leading-[1.12] md:col-[2/6] md:pl-4 md:text-[96px] lg:row-start-2 lg:text-[clamp(96px,8.9vw,128px)]">
          <span class="v4-line"><span>{{ t(K + 'title_1') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms">{{ t(K + 'title_2a') }}<span class="whitespace-nowrap"><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'title_hl') }}</span>{{ t(K + 'title_2b') }}</span></span></span>
        </h1>
        <p class="v4-paper col-[2/3] m-0 mt-8 text-base leading-[1.9] md:col-[3/5] md:pl-4 md:text-lg lg:row-start-3 lg:mt-10">{{ t(K + 'lead') }}</p>
        <div class="v4-paper col-[2/3] mt-10 flex flex-col gap-2 border-t border-foundation-blue pt-5 md:col-[3/5] md:pl-4 lg:col-[6/7] lg:row-[1/3] lg:mt-12 lg:self-start lg:border-t-0 lg:px-6 lg:pt-0">
          <span class="v4-mono text-xs">EST. {{ t(K + 'est') }}</span>
          <b class="font-serif text-[48px] font-black leading-none md:text-[64px]">2000</b>
          <span class="text-[15px]">{{ t(K + 'est_date') }}</span>
        </div>
      </div>
    </section>

    <!-- 緣起全文＋引言 -->
    <section v-reveal class="v4-sec" :aria-label="t(K + 'text_label')">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_46.6667%_30%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">TEXT {{ t(K + 'text_label') }}</p>
        <div class="col-[2/3] bg-paper pb-10 pt-4 lg:col-[3/4] lg:px-6 lg:pb-14 lg:pt-6">
          <p v-for="(para, i) in paras" :key="i" class="m-0 grid grid-cols-[40px_minmax(0,1fr)] py-5 text-base leading-[2] md:grid-cols-[56px_minmax(0,1fr)] md:text-[17px]" :class="i ? 'border-t border-foundation-gray' : ''">
            <b class="v4-mono pt-1 text-[13px] font-semibold">¶{{ i + 1 }}</b><span>{{ para }}</span>
          </p>
        </div>
        <div class="col-[2/3] bg-paper pb-14 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pt-10">
          <div class="flex flex-col gap-8 lg:sticky lg:top-[160px]">
            <blockquote class="m-0 border-t border-foundation-blue pt-6 font-serif text-[22px] font-bold leading-[1.7] md:text-[28px]">
              「<span class="v4-hl">{{ t(K + 'quote_hl') }}</span>{{ t(K + 'quote_rest') }}」
              <footer class="v4-mono mt-3.5 text-xs font-normal">{{ t(K + 'quote_by') }}</footer>
            </blockquote>
            <figure class="m-0">
              <img data-testid="origin-photo" :src="photoCare" :alt="t(K + 'photo_alt')" loading="lazy" class="block aspect-[4/3] w-full border border-foundation-blue object-cover" />
              <figcaption class="v4-mono mt-2.5 text-xs">{{ t(K + 'photo_caption') }}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- 兩大支柱 -->
    <section v-reveal class="v4-sec" aria-labelledby="ao-pillars">
      <V4CrossRow />
      <div class="v4-grid pb-14 lg:pb-16">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 md:col-[2/7] lg:col-[2/3] lg:row-start-1 lg:px-6 lg:pt-11">
          <span class="v4-mono text-[13px]">PILLARS {{ t(K + 'pillars_label') }}</span>
          <h2 id="ao-pillars" class="m-0 font-serif text-[30px] font-black leading-[1.35]">{{ t(K + 'pillars_title_1') }}<br />{{ t(K + 'pillars_title_2') }}</h2>
        </div>
        <span aria-hidden="true" class="hidden items-center lg:col-[4/5] lg:row-start-1 lg:mt-[60px] lg:flex"><span class="h-0.5 flex-1 bg-foundation-lightblue" /><span class="h-2 w-2 bg-foundation-lightblue" /><span class="h-0.5 flex-1 bg-foundation-lightblue" /></span>
        <div
          v-for="(p, i) in pillars"
          :key="p.code"
          class="col-[2/3] mt-6 flex min-h-[240px] flex-col gap-3 border border-foundation-blue p-6 md:p-7 lg:row-start-1 lg:mt-[60px] lg:min-h-[280px]"
          :class="i === 0 ? 'bg-paper md:col-[2/5] lg:col-[3/4]' : 'bg-foundation-blue text-white md:col-[2/7] lg:col-[5/6]'"
        >
          <span class="v4-mono text-xs">{{ p.code }}</span>
          <b class="font-serif text-[28px] font-black md:text-[34px]">{{ p.title }}</b>
          <span class="text-base leading-[1.9]">{{ p.desc }}</span>
          <RouterLink :to="p.to" class="mt-auto self-start font-bold underline underline-offset-[6px]" :class="i ? 'text-white' : ''">{{ p.link }} →</RouterLink>
        </div>
        <div class="v4-paper col-[2/3] mt-10 flex flex-col gap-2.5 md:col-[2/7] lg:col-[6/7] lg:row-start-1 lg:mt-[60px] lg:px-6">
          <span class="v4-mono text-xs">NEXT {{ t(K + 'next') }}</span>
          <RouterLink to="/about-org" class="font-serif text-2xl font-bold underline underline-offset-[6px]">{{ t('nav.v4.about_org') }} →</RouterLink>
          <RouterLink to="/about-history" class="font-serif text-2xl font-bold underline underline-offset-[6px]">{{ t('nav.v4.about_history') }} →</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
