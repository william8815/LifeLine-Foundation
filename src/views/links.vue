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
  title: computed(() => t('links.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('links.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('links.seo.title')),
  description: computed(() => t('links.seo.description')),
  ogTitle: computed(() => t('links.seo.og_title')),
  ogDescription: computed(() => t('links.seo.og_description')),
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('links.seo.twitter_title')),
  twitterDescription: computed(() => t('links.seo.twitter_description'))
})

const K = 'links.v4.'
const partners = computed(() => [
  {
    name: t('links.partners.p1_name'),
    url: "https://www.oldpeople.org.tw/pop/",
    desc: t('links.partners.p1_desc')
  },
  {
    name: t('links.partners.p2_name'),
    url: "https://www.qif.org.tw/",
    desc: t('links.partners.p2_desc')
  },
  {
    name: t('links.partners.p3_name'),
    url: "https://www.hondao.org.tw/",
    desc: t('links.partners.p3_desc')
  },
  {
    name: t('links.partners.p4_name'),
    url: "https://www.ofo.org.tw/",
    desc: t('links.partners.p4_desc')
  },
  {
    name: t('links.partners.p5_name'),
    url: "https://www.elder.org.tw/",
    desc: t('links.partners.p5_desc')
  },
  {
    name: t('links.partners.p6_name'),
    url: "https://www.genesis.org.tw/",
    desc: t('links.partners.p6_desc')
  }
])
const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />
    <V4AboutNav current="links" />

    <!-- 標題 -->
    <section class="relative z-[1]" aria-labelledby="lk-h1">
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_46.6667%_30%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3 pt-8 lg:px-6 lg:py-12">
          <span class="v4-mono text-xs md:text-[13px]">14 / {{ t(K + 'section') }}</span>
          <span class="text-sm leading-[1.8] md:text-[15px]">{{ t(K + 'sub') }}</span>
        </div>
        <h1 id="lk-h1" class="v4-paper col-[2/3] m-0 self-start justify-self-start pt-6 font-serif text-[48px] font-black leading-[1.15] md:text-[80px] lg:col-[3/4] lg:px-6 lg:pb-12 lg:pt-10 lg:text-[clamp(72px,7.2vw,104px)]">
          <span class="v4-line"><span>{{ t(K + 'title_1') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms"><span class="whitespace-nowrap"><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'title_hl') }}</span>{{ t(K + 'title_2b') }}</span></span></span>
        </h1>
        <p class="v4-paper col-[2/3] m-0 pb-12 pt-6 text-base leading-[1.95] lg:col-[4/5] lg:self-end lg:border-l lg:border-foundation-gray lg:px-6 lg:py-12">{{ t(K + 'lead') }}</p>
      </div>
    </section>

    <!-- 夥伴目錄 -->
    <section v-reveal class="v4-sec" :aria-label="partners.length + ' ' + t(K + 'index')">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">INDEX {{ partners.length }} {{ t(K + 'index') }}</p>
        <div data-testid="partner-links" class="col-[2/3] bg-paper pb-16 pt-4 lg:col-[3/4] lg:px-6 lg:pt-6">
          <div aria-hidden="true" class="v4-mono hidden grid-cols-[72px_minmax(0,1fr)_minmax(0,1.2fr)_200px_36px] gap-x-6 border-b border-foundation-blue py-3 text-xs lg:grid">
            <span>NO.</span><span>PARTNER {{ t(K + 'col_partner') }}</span><span>FOCUS {{ t(K + 'col_focus') }}</span><span>LINK {{ t(K + 'col_link') }}</span><span />
          </div>
          <a
            v-for="(p, i) in partners"
            :key="p.url"
            :href="p.url"
            target="_blank"
            rel="noopener"
            v-reveal="{ delay: (i % 3) * 80 }"
            class="lk-row v4-tap group grid grid-cols-[48px_minmax(0,1fr)_36px] items-baseline gap-x-4 gap-y-2 border-b border-foundation-gray py-6 no-underline hover:bg-foundation-beige active:bg-foundation-beige lg:grid-cols-[72px_minmax(0,1fr)_minmax(0,1.2fr)_200px_36px] lg:gap-x-6"
          >
            <span class="v4-mono text-[13px]">L-0{{ i + 1 }}</span>
            <span class="font-serif text-[22px] font-black md:text-[28px]"><span class="t">{{ p.name }}</span></span>
            <span class="col-start-2 text-[15px] leading-[1.8] lg:col-start-auto">{{ p.desc }}</span>
            <span class="v4-mono col-start-2 text-[13px] lg:col-start-auto">{{ host(p.url) }}<span class="sr-only">{{ t(K + 'new_tab_sr') }}</span></span>
            <span data-v4-go aria-hidden="true" class="v4-go col-start-3 row-span-3 row-start-1 self-center lg:col-start-5 lg:row-span-1">↗</span>
          </a>
          <p class="v4-mono m-0 mt-6 text-xs">{{ t(K + 'new_tab') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.lk-row:hover .t,
.lk-row:focus-visible .t {
  background: #ffdc8c;
}
</style>
