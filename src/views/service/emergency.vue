<script setup>
import { computed } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4ServiceHero from '@/components/v4/V4ServiceHero.vue'
import V4SectionIndex from '@/components/v4/V4SectionIndex.vue'
import V4Steps from '@/components/v4/V4Steps.vue'
import V4Faq from '@/components/v4/V4Faq.vue'
import V4SeeAlso from '@/components/v4/V4SeeAlso.vue'
import V4MobileBar from '@/components/v4/V4MobileBar.vue'
// images
import emergency2_1 from '@/assets/images/services/emergency2_1.png'
import emergency2_2 from '@/assets/images/services/emergency2_2.png'
import step1 from '@/assets/images/web/emergency1_1.webp'
import step2 from '@/assets/images/web/emergency1_2.webp'
import step3 from '@/assets/images/web/emergency1_3.webp'
import step4 from '@/assets/images/web/emergency1_4.webp'
import wearNecklace from '@/assets/images/web/emergency2_3.webp'
import wearBand from '@/assets/images/web/emergency2_4.webp'
import wearWatch from '@/assets/images/web/emergency2_5.webp'

const STEP_IMGS = [step1, step2, step3, step4]
const WEAR_IMGS = [wearNecklace, wearBand, wearWatch]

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
const steps = computed(() => {
  const alts = list('step_img_alts')
  return list('steps').map((s, i) => ({ code: `B-${i + 1}`, ...s, img: { src: STEP_IMGS[i], alt: alts[i] } }))
})
const t1 = computed(() => ({ cols: list('t1_cols'), rows: list('t1_rows') }))
const wear = computed(() => t1.value.rows.map((r, i) => ({ src: WEAR_IMGS[i], name: r.name })))
const t2 = computed(() => ({ cols: list('t2_cols'), rows: list('t2_rows') }))
const faq = computed(() => list('faq'))
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />

    <V4ServiceHero
      animate
      code="S-01"
      :tag="'EMERGENCY · ' + t(K + 'tag')"
      :crumb="t('nav.service_emergency')"
      :title-lines="[t(K + 'title_1'), t(K + 'title_2')]"
      :vertical="t(K + 'vertical')"
      :tel="t(K + 'consult')"
      :secondary="{ to: '/service-risk-check', label: t(K + 'check') }"
      :img="{ src: emergency2_1, alt: t(K + 'img_alt'), dim: t(K + 'img_dim'), fig: t(K + 'fig') }"
    >
      <template #lead>{{ t(K + 'lead_a') }}<span class="v4-hl">{{ t(K + 'lead_hl') }}</span>{{ t(K + 'lead_b') }}</template>
    </V4ServiceHero>

    <V4SectionIndex :items="index" tel />

    <!-- A 認識系統 -->
    <section id="a" class="v4-anchor relative z-[1] v4-grid">
      <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-xs md:col-[2/7] md:px-0 md:text-[13px] lg:col-[2/3] lg:px-6 lg:pt-12">A / {{ t(K + 'idx_a') }}</p>
      <div v-reveal class="v4-paper col-[2/3] flex flex-col gap-6 pb-14 pt-4 md:col-[2/7] lg:col-[3/7] lg:px-6 lg:pb-16 lg:pt-12">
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
        <div v-reveal class="v4-paper col-[2/3] flex flex-col gap-3.5 self-start md:col-[2/7] lg:col-[2/3] lg:px-6 lg:pt-11">
          <span class="v4-mono text-xs md:text-[13px]">B / {{ t(K + 'idx_b') }}</span>
          <h2 id="b-t" class="m-0 font-serif text-[28px] font-black leading-[1.35] md:text-[30px]">{{ t(K + 'b_title_1') }}<br class="hidden lg:block" />{{ t(K + 'b_title_2') }}</h2>
        </div>
        <V4Steps reveal class="col-[2/3] mt-8 md:col-[2/7] lg:col-[3/8] lg:mt-0 lg:pr-12" :steps="steps" />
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
        <div v-reveal class="col-[2/3] flex flex-col gap-3 bg-paper pt-8 lg:col-[3/4] lg:px-6 lg:py-12">
          <img :src="emergency2_2" :alt="t(K + 'phone_alt')" class="block h-[220px] w-full bg-white object-contain md:h-[300px]" />
          <div class="v4-dim v4-mono"><span>{{ t(K + 'phone_dim') }}</span></div>
          <p class="m-0 mt-2 text-[15px] leading-[1.85]">{{ t(K + 'phone_desc') }}</p>
        </div>
        <div class="col-[2/3] bg-paper pb-12 pt-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pb-14 lg:pt-12">
          <figure v-reveal="{ delay: 120 }" class="m-0 mb-9">
            <ul class="m-0 grid list-none grid-cols-3 gap-px border border-foundation-blue bg-foundation-blue p-0">
              <li v-for="w in wear" :key="w.name" class="flex flex-col bg-white">
                <img data-testid="wear-img" :src="w.src" :alt="w.name" loading="lazy" class="block aspect-square w-full object-contain p-3" />
                <span class="border-t border-foundation-gray bg-paper px-3 py-2 text-center font-serif text-base font-bold">{{ w.name }}</span>
              </li>
            </ul>
            <figcaption class="v4-mono mt-2.5 text-xs">{{ t(K + 'wear_caption') }}</figcaption>
          </figure>
          <div v-reveal="{ delay: 200 }" class="overflow-x-auto">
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
          <div v-reveal class="mt-9 overflow-x-auto">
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
          <div v-reveal class="flex flex-col gap-5">
            <h2 id="d-t" class="m-0 font-serif text-[28px] font-black leading-[1.4] md:text-[36px] lg:text-[clamp(32px,3.05vw,44px)]">
              {{ t(K + 'd_title_a') }}<br /><span class="v4-hl">{{ t(K + 'd_title_hl') }}</span>
            </h2>
            <p class="m-0 text-base leading-[1.9] md:text-[17px]">{{ t(K + 'd_desc') }}</p>
          </div>
          <div v-reveal="{ delay: 150 }" class="flex flex-col border border-foundation-blue">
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
        <V4Faq v-reveal prefix="E" :items="faq" class="v4-paper col-[2/3] pb-12 pt-2 md:col-[2/7] lg:col-[3/7] lg:px-6 lg:pb-14 lg:pt-8" />
      </div>
    </section>

    <V4SeeAlso current="emergency" />
    <V4MobileBar />
  </div>
</template>
