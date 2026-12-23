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
import falldetection1_1 from '@/assets/images/services/falldetection1_1.png'
import iconFall from '@/assets/images/web/falldetection2_1.png'
import iconFence from '@/assets/images/web/falldetection2_2.png'
import iconGps from '@/assets/images/web/falldetection2_3.png'
import iconService from '@/assets/images/web/falldetection2_4.png'

const FEATURE_ICONS = [iconFall, iconFence, iconGps, iconService]

const { t, tm, rt } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('service_fall_detection.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('service_fall_detection.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('service_fall_detection.seo.title')),
  description: computed(() => t('service_fall_detection.seo.description')),
  ogTitle: computed(() => t('service_fall_detection.seo.og_title')),
  ogDescription: computed(() => t('service_fall_detection.seo.og_description')),
  ogImage: falldetection1_1,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('service_fall_detection.seo.twitter_title')),
  twitterDescription: computed(() => t('service_fall_detection.seo.twitter_description'))
})
const K = 'service_fall_detection.v4.'
const list = (key) => tm(K + key).map((o) => (typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v)])) : rt(o)))
const index = computed(() => ['a', 'b', 'c'].map((id) => ({ id, label: t(K + 'idx_' + id) })))
const FEATURE_TAGS = ['FALL', 'GEOFENCE', 'GPS', '24H CENTER']
const features = computed(() => list('features').map((f, i) => ({ code: `F-${i + 1} · ${FEATURE_TAGS[i]}`, ...f })))
const SUBSIDY = ['100%', '75%', '50%']
const subsidy = computed(() => ({ cols: list('t_cols'), rows: list('t_rows').map((r, i) => ({ ...r, width: SUBSIDY[i] })) }))
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />

    <V4ServiceHero
      animate
      code="S-02"
      tag="FALL DETECTION · CARENET 4G"
      :crumb="t('nav.service_fall_detection')"
      :title-lines="[t(K + 'title_1'), t(K + 'title_2')]"
      :vertical="t(K + 'vertical')"
      :tel="t(K + 'consult')"
      :secondary="{ to: '/service-risk-check', label: t(K + 'check') }"
      :img="{ src: falldetection1_1, alt: t(K + 'img_alt'), dim: t(K + 'img_dim'), fig: t(K + 'fig'), fit: 'contain' }"
    >
      <template #lead>{{ t(K + 'lead_a') }}<span class="v4-hl">{{ t(K + 'lead_hl') }}</span>{{ t(K + 'lead_b') }}</template>
    </V4ServiceHero>

    <V4SectionIndex :items="index" tel />

    <!-- A 裝置介紹 -->
    <section id="a" class="v4-anchor relative z-[1] v4-grid">
      <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs md:col-[2/7] md:text-[13px] lg:col-[2/3] lg:px-6 lg:pt-12">A / {{ t(K + 'idx_a') }}</p>
      <div class="v4-paper col-[2/3] flex flex-col gap-6 pb-14 pt-4 md:col-[2/7] lg:col-[3/7] lg:px-6 lg:pb-16 lg:pt-12">
        <p class="m-0 font-serif text-[30px] font-black leading-[1.45] md:text-[40px] lg:text-[48px]">
          {{ t(K + 'a_title_1') }}<br />{{ t(K + 'a_title_2') }}<span class="v4-hl">{{ t(K + 'a_title_hl') }}</span>{{ t(K + 'a_title_3') }}
        </p>
        <p class="m-0 max-w-[40em] text-base leading-[1.95] md:text-lg">{{ t(K + 'a_desc') }}</p>
      </div>
    </section>

    <!-- B 功能特色 -->
    <section v-reveal id="b" class="v4-anchor v4-sec" aria-labelledby="b-t">
      <V4CrossRow />
      <div class="v4-grid">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 md:col-[2/7] lg:col-[2/3] lg:px-6 lg:pt-12">
          <span class="v4-mono text-xs md:text-[13px]">B / {{ t(K + 'idx_b') }}</span>
          <h2 id="b-t" class="m-0 font-serif text-[26px] font-black leading-[1.4]">{{ t(K + 'b_title_1') }}<br class="hidden lg:block" />{{ t(K + 'b_title_2') }}</h2>
        </div>
        <div class="col-[2/3] pb-14 pt-8 md:col-[2/7] lg:col-[3/7] lg:px-6 lg:pb-16 lg:pt-12">
          <div class="relative grid border border-foundation-blue md:grid-cols-2">
            <div
              v-for="(f, i) in features"
              :key="f.code"
              class="relative flex flex-col gap-2.5 bg-paper px-6 pb-8 pt-7 md:px-8 md:pb-9 md:pt-8"
              :class="[
                i > 0 ? 'border-t border-foundation-blue md:border-t-0' : '',
                i % 2 === 0 ? 'md:border-r md:border-foundation-blue' : 'md:pl-[76px]',
                i < 2 ? 'md:border-b md:border-foundation-blue' : '',
              ]"
            >
              <img data-testid="feature-icon" :src="FEATURE_ICONS[i]" alt="" aria-hidden="true" loading="lazy" class="mb-1 block h-16 w-16 object-contain md:h-20 md:w-20" />
              <span class="v4-mono text-xs">{{ f.code }}</span>
              <b class="font-serif text-[24px] md:text-[30px]">{{ f.title }}</b>
              <span class="max-w-[22em] text-base leading-[1.85]">{{ f.desc }}</span>
            </div>
            <div aria-hidden="true" class="v4-mono absolute left-1/2 top-1/2 z-[1] -ml-8 -mt-8 hidden h-16 w-16 items-center justify-center bg-foundation-blue text-base font-semibold text-white md:flex">4G</div>
            <svg aria-hidden="true" class="absolute left-1/2 top-1/2 -ml-[60px] -mt-[60px] hidden h-[120px] w-[120px] overflow-visible md:block" viewBox="0 0 120 120" fill="none">
              <rect x="1" y="1" width="118" height="118" stroke="#60a5fa" stroke-width="2" stroke-dasharray="6 6" />
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- C 費用與補助 -->
    <section v-reveal id="c" class="v4-anchor v4-sec" aria-labelledby="c-t">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_46.6667%_30%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3.5 pt-10 lg:px-6 lg:py-12">
          <span class="v4-mono text-xs md:text-[13px]">C / {{ t(K + 'idx_c') }}</span>
          <h2 id="c-t" class="m-0 font-serif text-[26px] font-black leading-[1.4]">{{ t(K + 'c_title_1') }}<br class="hidden lg:block" />{{ t(K + 'c_title_2') }}</h2>
        </div>
        <div class="col-[2/3] flex flex-col gap-7 bg-paper pt-8 lg:col-[3/4] lg:px-6 lg:pb-16 lg:pt-12">
          <table class="v4-spec text-base">
            <caption class="v4-mono pb-3 text-left text-[13px]">表 C-1　{{ t(K + 't_caption') }}</caption>
            <thead>
              <tr>
                <th scope="col">{{ subsidy.cols[0] }}</th>
                <th scope="col" class="w-[38%] md:w-[52%]">{{ subsidy.cols[1] }}</th>
                <th scope="col">{{ subsidy.cols[2] }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in subsidy.rows" :key="r.name">
                <th scope="row" class="!font-serif !text-lg !font-bold !tracking-normal md:!text-[22px]">{{ r.name }}</th>
                <td><div data-testid="subsidy-bar" class="mt-2.5 h-[9px] bg-foundation-blue" :style="{ width: r.width }" /></td>
                <td><b>{{ r.desc }}</b></td>
              </tr>
            </tbody>
          </table>
          <p class="m-0 border border-foundation-blue px-5 py-[18px] text-base leading-[1.9]">
            <span class="v4-mono mr-3 text-xs">NOTE</span>{{ t(K + 'note_a') }}<b class="v4-hl">{{ t(K + 'note_hl') }}</b>{{ t(K + 'note_b') }}
          </p>
        </div>
        <V4PriceCard
          class="col-[2/3] pb-14 pt-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pb-16 lg:pt-12"
          product="Carenet 4G Positioning Device"
          price="10,000"
          :note="t(K + 'warranty')"
          :tel="t(K + 'subsidy_call')"
        />
      </div>
    </section>

    <V4SeeAlso current="fall" />
    <V4MobileBar />
  </div>
</template>
