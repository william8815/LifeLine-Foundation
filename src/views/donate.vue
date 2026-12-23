<script setup>
import photoFamily from '@/assets/images/web/hero-banner.webp'
import { ref, computed, nextTick } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'

const { t } = useI18n()
const K = 'donate.v4.'

// SEO Metadata
useHead({
  title: computed(() => t('donate.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('donate.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('donate.seo.title')),
  description: computed(() => t('donate.seo.description')),
  ogTitle: computed(() => t('donate.seo.og_title')),
  ogDescription: computed(() => t('donate.seo.og_description')),
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('donate.seo.twitter_title')),
  twitterDescription: computed(() => t('donate.seo.twitter_description'))
})

const donationMethods = computed(() => [
  {
    title: t('donate.methods.post.title'),
    icon: 'post',
    details: [
      { label: t('donate.methods.post.account_label'), value: '19578734', highlight: true },
      { label: t('donate.methods.post.name_label'), value: t('donate.methods.post.name_value') },
    ],
    steps: [
      t('donate.methods.post.step1'),
      t('donate.methods.post.step2'),
      t('donate.methods.post.step3'),
      t('donate.methods.post.step4')
    ]
  },
  {
    title: t('donate.methods.atm.title'),
    icon: 'atm',
    details: [
      { label: t('donate.methods.atm.bank_code_label'), value: '700', highlight: true },
      { label: t('donate.methods.atm.account_label'), value: '0001990-0367989', highlight: true },
      { label: t('donate.methods.atm.name_label'), value: t('donate.methods.atm.name_value') },
    ],
    steps: [
      t('donate.methods.atm.step1'),
      t('donate.methods.atm.step2'),
      t('donate.methods.atm.step3')
    ]
  },
  {
    title: t('donate.methods.check.title'),
    icon: 'check',
    details: [
      { label: t('donate.methods.check.payee_label'), value: t('donate.methods.check.payee_value') },
      { label: t('donate.methods.check.note_label'), value: t('donate.methods.check.note_value') },
    ],
    steps: [
      t('donate.methods.check.step1'),
      t('donate.methods.check.step2'),
      t('donate.methods.check.step3')
    ]
  },
  {
    title: t('donate.methods.cash.title'),
    icon: 'cash',
    details: [
      { label: t('donate.methods.cash.location_label'), value: t('donate.methods.cash.location_value') },
      { label: t('donate.methods.cash.address_label'), value: t('donate.methods.cash.address_value') },
    ],
    steps: [
      t('donate.methods.cash.step1'),
      t('donate.methods.cash.step2'),
      t('donate.methods.cash.step3')
    ]
  }
])

// ── v4 版面：四種方式為分頁，只顯示目前方式 ──────────────
const activeMethod = ref(0)
const tabRefs = ref([])
const current = computed(() => donationMethods.value[activeMethod.value])
const code = computed(() => 'M-0' + (activeMethod.value + 1))
const selectMethod = async (i, focus = false) => {
  activeMethod.value = i
  if (focus) {
    await nextTick()
    tabRefs.value[i]?.focus()
  }
}
// 方向鍵／Home／End 切換分頁（WAI-ARIA tabs，選取即切換）
const onTabKey = (e) => {
  const n = donationMethods.value.length
  const map = { ArrowRight: activeMethod.value + 1, ArrowDown: activeMethod.value + 1, ArrowLeft: activeMethod.value - 1, ArrowUp: activeMethod.value - 1, Home: 0, End: n - 1 }
  if (!(e.key in map)) return
  e.preventDefault()
  selectMethod((map[e.key] + n) % n, true)
}
const copiedValue = ref('')
const copyValue = async (value) => {
  try {
    await navigator.clipboard.writeText(value)
    copiedValue.value = value
    setTimeout(() => { copiedValue.value = '' }, 2000)
  } catch (error) {
    console.error('複製失敗:', error)
  }
}
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />

    <!-- 標題 -->
    <section class="relative z-[1]" aria-labelledby="dn-h1">
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_57.7778%_23.8889%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3 pt-8 lg:px-6 lg:py-12">
          <span class="v4-mono text-xs md:text-[13px]">12 / {{ t(K + 'section') }}</span>
          <span class="hidden text-[15px] leading-[1.8] lg:block">{{ t(K + 'sub') }}</span>
        </div>
        <div class="v4-paper col-[2/3] flex flex-col gap-6 pb-10 pt-5 lg:col-[3/4] lg:px-6 lg:pb-12 lg:pt-10">
          <h1 id="dn-h1" class="m-0 font-serif text-[36px] font-black leading-[1.25] md:text-[60px] lg:text-[clamp(60px,5.6vw,80px)] lg:leading-[1.2]">
            <span class="v4-line"><span>{{ t(K + 'title_1') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms">{{ t(K + 'title_2a') }}<span class="whitespace-nowrap"><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'title_hl') }}</span>{{ t(K + 'title_2b') }}</span></span></span>
          </h1>
          <p class="m-0 max-w-[34em] text-base leading-[1.9] md:text-lg">{{ t(K + 'lead') }}</p>
        </div>
        <div class="relative col-[2/3] hidden flex-col justify-end gap-3 pb-12 pl-6 pr-8 lg:col-[4/5] lg:flex">
          <span aria-hidden="true" class="absolute bottom-12 left-6 top-12 w-0.5 bg-foundation-lightblue" />
          <p class="v4-paper m-0 pl-6 font-serif text-[22px] font-bold leading-[1.7]">{{ t(K + 'quote_1') }}<br />{{ t(K + 'quote_2') }}</p>
          <p class="v4-mono v4-paper m-0 pl-6 text-xs">{{ t(K + 'ask') }}</p>
        </div>
      </div>
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] pb-12 md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%] lg:pb-16">
        <figure class="col-[2/3] m-0 lg:col-[3/4] lg:px-6">
          <img data-testid="donate-photo" :src="photoFamily" :alt="t(K + 'photo_alt')" loading="lazy" class="block h-[220px] w-full border border-foundation-blue object-cover [object-position:58%_center] md:h-[340px] lg:h-[420px]" />
          <figcaption class="v4-mono v4-paper mt-2.5 inline-block text-xs">{{ t(K + 'photo_caption') }}</figcaption>
        </figure>
      </div>
    </section>

    <!-- 方式分頁 -->
    <div v-reveal class="v4-sec">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_minmax(0,1fr)_5%]">
        <p class="v4-paper col-[2/3] m-0 flex flex-col gap-1.5 pt-8 lg:self-center lg:px-6 lg:pt-0">
          <span class="v4-mono text-xs">{{ t(K + 'methods_label') }}</span>
          <span data-testid="tabs-hint" class="text-sm leading-[1.7]">{{ t(K + 'tabs_hint') }}</span>
        </p>
        <div role="tablist" :aria-label="t(K + 'methods_label')" class="col-[2/3] my-6 grid grid-cols-2 pl-px pt-px md:grid-cols-4 lg:col-[3/4] lg:my-6">
          <button
            v-for="(m, i) in donationMethods"
            :id="'dn-tab-' + i"
            :key="m.icon"
            :ref="(el) => (tabRefs[i] = el)"
            type="button"
            role="tab"
            :aria-selected="activeMethod === i"
            aria-controls="dn-panel"
            :tabindex="activeMethod === i ? 0 : -1"
            class="dn-tab v4-tap -ml-px -mt-px flex h-16 flex-col justify-center gap-0.5 border border-foundation-blue px-3.5 text-left md:h-20 lg:h-24 lg:px-6"
            :class="activeMethod === i ? 'bg-foundation-blue text-white' : 'bg-paper hover:bg-foundation-beige active:bg-foundation-beige'"
            @click="selectMethod(i)"
            @keydown="onTabKey"
          >
            <span class="v4-mono flex items-center gap-2 text-[11px] md:text-xs">
              <span aria-hidden="true" class="h-2 w-2" :class="activeMethod === i ? 'bg-foundation-beige' : 'border border-foundation-blue'" />M-0{{ i + 1 }}
            </span>
            <b class="font-serif text-lg font-black md:text-2xl"><span class="dn-t">{{ m.title }}</span></b>
          </button>
        </div>
      </div>
    </div>

    <!-- 目前方式的資料與步驟 -->
    <section id="dn-panel" role="tabpanel" :aria-labelledby="'dn-tab-' + activeMethod" class="v4-sec" tabindex="0">
      <V4CrossRow />
      <!-- 切換方式時內容淡入 -->
      <div :key="activeMethod" class="v4-swap grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_33.3333%_43.3333%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 hidden pt-10 text-[13px] lg:block lg:px-6">{{ code }}</p>
        <div class="col-[2/3] bg-paper pt-8 lg:col-[3/4] lg:px-6 lg:pb-14 lg:pt-10">
          <span class="v4-mono block pb-3 text-xs">表 {{ code }}　{{ t(K + 'table') }}</span>
          <dl class="m-0 border-t border-foundation-blue">
            <div v-for="d in current.details" :key="d.label" class="grid grid-cols-[88px_minmax(0,1fr)] items-baseline border-b border-foundation-gray py-4 md:grid-cols-[110px_minmax(0,1fr)] md:py-5">
              <dt class="v4-mono text-xs">{{ d.label }}</dt>
              <dd class="m-0 flex flex-wrap items-center gap-x-4 gap-y-2">
                <b class="font-serif text-xl [overflow-wrap:anywhere] md:text-2xl" :class="d.highlight ? 'bg-foundation-beige px-1' : ''">{{ d.value }}</b>
                <button v-if="d.highlight" type="button" class="v4-mono inline-flex h-9 items-center border border-foundation-blue bg-paper px-3 text-xs hover:bg-foundation-beige" :aria-label="t(K + 'copy') + ' ' + d.label" @click="copyValue(d.value)">
                  {{ copiedValue === d.value ? t(K + 'copied') : t(K + 'copy') }}
                </button>
              </dd>
            </div>
          </dl>
        </div>
        <div class="col-[2/3] bg-paper pb-12 pt-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pb-14">
          <span class="v4-mono block pb-3 text-xs">{{ t(K + 'steps') }}</span>
          <ol class="m-0 list-none border-t border-foundation-gray p-0">
            <li v-for="(step, i) in current.steps" :key="i" class="grid grid-cols-[40px_minmax(0,1fr)] border-b border-foundation-gray py-4 text-[15px] leading-[1.85] md:grid-cols-[56px_minmax(0,1fr)] md:text-base">
              <span class="v4-mono pt-0.5 text-xs md:text-[13px]">0{{ i + 1 }}</span><span>{{ step }}</span>
            </li>
          </ol>
          <a href="tel:0287585858" class="mt-8 hidden h-16 items-center bg-foundation-orange px-7 text-[20px] font-bold text-white no-underline hover:bg-[#d96300] md:inline-flex">{{ t(K + 'call') }}</a>
        </div>
      </div>
    </section>

    <!-- 收據說明（常駐） -->
    <section v-reveal class="v4-sec" aria-label="NOTE">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-8 text-[13px] lg:px-6">NOTE</p>
        <div class="col-[2/3] flex flex-col gap-4 bg-paper pb-12 pt-4 text-[15px] leading-[1.85] md:flex-row md:gap-12 md:text-base lg:col-[3/4] lg:px-6 lg:pt-8">
          <p class="m-0 flex-1"><b class="bg-foundation-beige">{{ t(K + 'receipt') }}</b>　{{ t(K + 'receipt_text') }}</p>
          <p class="m-0 flex-1"><b class="bg-foundation-beige">{{ t(K + 'member') }}</b>　{{ t(K + 'member_text') }}</p>
        </div>
      </div>
    </section>

    <!-- 手機底部固定 -->
    <nav data-testid="donate-call-bar" :aria-label="t('common.v4.quick_actions')" class="sticky bottom-0 z-40 md:hidden">
      <a href="tel:0287585858" class="flex h-14 items-center justify-center bg-foundation-orange text-[19px] font-bold text-white no-underline">{{ t(K + 'call') }}</a>
    </nav>
  </div>
</template>

<style scoped>
.dn-tab:not([aria-selected='true']):hover .dn-t {
  background: #ffdc8c;
}
</style>
