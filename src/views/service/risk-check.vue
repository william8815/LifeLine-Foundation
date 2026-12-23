<script setup>
import { ref, computed, nextTick } from 'vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4Label from '@/components/v4/V4Label.vue'

const { t } = useI18n()

// SEO Metadata
useHead({
  title: computed(() => t('service_risk_check.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('service_risk_check.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('service_risk_check.seo.title')),
  description: computed(() => t('service_risk_check.seo.description')),
  ogTitle: computed(() => t('service_risk_check.seo.og_title')),
  ogDescription: computed(() => t('service_risk_check.seo.og_description')),
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('service_risk_check.seo.twitter_title')),
  twitterDescription: computed(() => t('service_risk_check.seo.twitter_description'))
})

const questions = computed(() => [
  t('service_risk_check.questions.q1'),
  t('service_risk_check.questions.q2'),
  t('service_risk_check.questions.q3'),
  t('service_risk_check.questions.q4'),
  t('service_risk_check.questions.q5'),
  t('service_risk_check.questions.q6'),
  t('service_risk_check.questions.q7'),
  t('service_risk_check.questions.q8'),
  t('service_risk_check.questions.q9')
])

const answers = ref(new Array(9).fill('no'))
const showResult = ref(false)
const resultRef = ref(null)

const yesCount = computed(() => answers.value.filter(a => a === 'yes').length)
const riskPercentage = computed(() => Math.round((yesCount.value / 9) * 100))

const riskMessage = computed(() => {
  const count = yesCount.value
  if (count <= 2) {
    return {
      title: t('service_risk_check.result.low_risk_title'),
      content: t('service_risk_check.result.low_risk_content'),
      followUp: [
        t('service_risk_check.result.low_risk_q1'),
        t('service_risk_check.result.low_risk_q2')
      ],
      color: 'text-foundation-blue'
    }
  } else if (count === 3 || count === 4) {
    return {
      title: t('service_risk_check.result.medium_risk_title'),
      content: t('service_risk_check.result.medium_risk_content'),
      color: 'text-foundation-orange'
    }
  } else {
    return {
      title: t('service_risk_check.result.high_risk_title'),
      content: t('service_risk_check.result.high_risk_content'),
      color: 'text-foundation-orange',
      urgent: true
    }
  }
})

// 一次一題：目前題號（0–8）
const current = ref(0)
const progress = computed(() =>
  questions.value.map((_, i) => ({ no: String(i + 1).padStart(2, '0'), done: showResult.value || i < current.value }))
)
const clearForm = () => {
  answers.value = new Array(9).fill('no')
  showResult.value = false
  current.value = 0
}
const answer = (value) => {
  answers.value[current.value] = value
  if (current.value === questions.value.length - 1) {
    submitForm()
  } else {
    current.value++
  }
}
const prev = () => {
  if (current.value > 0) current.value--
}

const submitForm = async () => {
  showResult.value = true
  await nextTick()
  if (resultRef.value) {
    const yOffset = -100 // 為上方導覽列留出空間
    const y = resultRef.value.getBoundingClientRect().top + window.pageYOffset + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />
    <section class="relative z-[1]" :aria-label="t('service_risk_check.v4.label')">
      <V4CrossRow />
      <div class="v4-grid min-h-[640px] lg:min-h-[860px]">
        <div class="v4-paper col-[2/3] flex flex-col gap-4 pt-5 md:col-[2/7] md:pt-11 lg:col-[2/3] lg:px-6">
          <V4Label index="02" :text="t('service_risk_check.v4.label')" />
          <h1 class="m-0 font-serif text-[22px] font-black leading-[1.4] lg:text-[27px]">
            {{ t('service_risk_check.v4.title_1') }}<br class="hidden lg:block" />{{ t('service_risk_check.v4.title_2') }}<br class="hidden lg:block" />{{ t('service_risk_check.v4.title_3') }}
          </h1>
          <p class="m-0 hidden text-[15px] leading-[1.85] md:block">{{ t('service_risk_check.v4.desc') }}</p>
          <p class="v4-mono m-0 hidden text-xs leading-[1.8] lg:block">{{ t('service_risk_check.v4.note_1') }}<br />{{ t('service_risk_check.v4.note_2') }}</p>
        </div>

        <div class="col-[2/3] pb-10 pt-6 md:col-[2/7] md:pb-16 lg:col-[3/8] lg:pl-6 lg:pr-[5%] lg:pt-11">
          <!-- 作答中 -->
          <div v-if="!showResult" class="v4-paper flex flex-col gap-6 md:gap-10">
            <div class="flex flex-col gap-2.5">
              <span class="v4-mono text-xs md:text-[13px]">Q {{ String(current + 1).padStart(2, '0') }} / 09</span>
              <div aria-hidden="true" class="flex border-l border-foundation-blue">
                <span v-for="b in progress" :key="b.no" class="flex flex-1 flex-col gap-1.5 border-r border-foundation-blue">
                  <span class="h-3 md:h-3.5" :class="b.done ? 'bg-foundation-beige' : ''" />
                  <span class="v4-mono hidden pl-1.5 text-[11px] md:block">{{ b.no }}</span>
                </span>
              </div>
            </div>
            <h2 aria-live="polite" class="m-0 min-h-[4.2em] font-serif text-[28px] font-black leading-[1.4] md:min-h-[2.6em] md:text-[40px] md:leading-[1.3] lg:text-[52px]">
              <span :key="current" class="v4-swap block">{{ questions[current] }}</span>
            </h2>
            <p data-testid="answer-hint" class="m-0 -mb-2 text-sm md:-mb-5">{{ t('service_risk_check.v4.answer_hint') }}</p>
            <div role="group" :aria-label="t('service_risk_check.v4.answer_group')" class="flex">
              <button
                v-for="(opt, i) in ['yes', 'no']"
                :key="opt"
                type="button"
                class="v4-tap group flex h-[112px] flex-1 cursor-pointer items-center justify-between gap-2 border border-foundation-blue bg-paper px-4 text-foundation-blue hover:bg-foundation-beige active:bg-foundation-beige md:h-[148px] md:px-8"
                :class="i === 1 ? '-ml-px' : ''"
                :aria-label="t('service_risk_check.v4.' + opt)"
                @click="answer(opt)"
              >
                <span class="v4-mono text-xs md:text-[13px]">{{ i === 0 ? 'A' : 'B' }}</span>
                <span class="font-serif text-[48px] font-black leading-none md:text-[72px]">{{ t('service_risk_check.v4.' + opt) }}</span>
                <span aria-hidden="true" data-v4-go class="v4-go">→</span>
              </button>
            </div>
            <div class="flex justify-between border-t border-foundation-gray pt-2 md:pt-3">
              <button type="button" class="v4-btn-link" :disabled="current === 0" @click="prev">{{ t('service_risk_check.v4.prev') }}</button>
              <button type="button" class="v4-btn-link" @click="clearForm">{{ t('service_risk_check.v4.reset') }}</button>
            </div>
            <p class="v4-mono m-0 text-[11px] leading-[1.8] lg:hidden">{{ t('service_risk_check.v4.note_1') }}　{{ t('service_risk_check.v4.note_2') }}</p>
          </div>

          <!-- 結果 -->
          <div v-else ref="resultRef" data-testid="risk-result" class="v4-paper flex flex-col gap-5 md:gap-8" aria-live="polite">
            <span class="v4-mono text-xs md:text-[13px]">RESULT — {{ t('service_risk_check.v4.result_label') }}</span>
            <div class="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-end md:gap-12">
              <b class="font-serif text-[112px] font-black leading-[.9] md:text-[168px]">{{ riskPercentage }}<span class="text-[40px] md:text-[56px]">%</span></b>
              <span class="flex flex-col gap-2.5 md:pb-2">
                <span class="v4-mono text-xs md:text-[13px]">{{ t('service_risk_check.v4.risk_index') }} · {{ t('service_risk_check.v4.yes_count', { n: yesCount }) }}</span>
                <span class="flex items-center gap-3 self-start">
                  <span aria-hidden="true" class="h-3 w-3 shrink-0 bg-current md:h-4 md:w-4" :class="riskMessage.color" />
                  <b class="bg-foundation-beige px-[.1em] font-serif text-[32px] font-black leading-[1.25] md:text-[48px] md:leading-[1.2]">{{ riskMessage.title }}</b>
                </span>
              </span>
            </div>
            <div aria-hidden="true" class="relative h-11 md:h-14">
              <div class="absolute left-0 right-0 top-4 h-px bg-foundation-blue md:top-5" />
              <div v-for="pos in ['0%', '33.33%', '55.55%', '100%']" :key="pos" class="absolute top-3.5 hidden h-[13px] w-px bg-foundation-blue md:block" :style="{ left: pos }" />
              <div class="absolute left-0 top-3.5 h-[5px] bg-foundation-lightblue md:top-[18px]" :style="{ width: riskPercentage + '%' }" />
              <div class="absolute top-1.5 -ml-1.5 h-[11px] w-[11px] bg-foundation-blue md:top-2 md:h-[13px] md:w-[13px]" :style="{ left: riskPercentage + '%' }" />
              <span class="v4-mono absolute left-0 top-[26px] text-[11px] md:top-[34px] md:text-xs"><span class="hidden md:inline">0 · </span>{{ t('service_risk_check.v4.scale_low') }}</span>
              <span class="v4-mono absolute left-[33.33%] top-[26px] ml-1.5 text-[11px] md:top-[34px] md:text-xs"><span class="hidden md:inline">3 · </span>{{ t('service_risk_check.v4.scale_mid') }}</span>
              <span class="v4-mono absolute left-[55.55%] top-[26px] ml-1.5 text-[11px] md:top-[34px] md:text-xs"><span class="hidden md:inline">5 · </span>{{ t('service_risk_check.v4.scale_high') }}</span>
              <span class="v4-mono absolute right-0 top-[34px] hidden text-xs md:block">9</span>
            </div>
            <p class="m-0 max-w-[46em] text-base leading-[1.9] md:text-[19px]">{{ riskMessage.content }}</p>
            <div v-if="riskMessage.followUp" class="grid border border-foundation-blue md:grid-cols-2">
              <div v-for="(q, i) in riskMessage.followUp" :key="i" class="flex flex-col gap-2 px-4 py-3.5 md:px-6 md:py-5" :class="i === 1 ? 'border-t border-foundation-blue md:border-l md:border-t-0' : ''">
                <span class="v4-mono hidden text-xs md:block">Q-{{ i === 0 ? 'A' : 'B' }}</span>
                <span class="font-serif text-lg font-bold leading-[1.6] md:text-[22px]">{{ q }}</span>
              </div>
            </div>
            <div class="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-0">
              <RouterLink to="/service-emergency" class="flex h-14 items-center justify-between gap-3 bg-foundation-blue px-5 text-[17px] font-bold text-white no-underline hover:bg-[#1a3895] md:h-16 md:px-7 md:text-[19px]">
                {{ t('service_risk_check.v4.emergency_cta') }} <span aria-hidden="true">→</span>
              </RouterLink>
              <a v-if="riskMessage.urgent" href="tel:0287585858" class="flex h-14 items-center bg-foundation-orange px-5 text-[19px] font-bold text-white no-underline hover:bg-[#d45f00] md:h-16 md:px-7">
                {{ t('service_risk_check.v4.call') }}
              </a>
              <button type="button" class="v4-btn-link self-start md:ml-7 md:self-auto" @click="clearForm">{{ t('service_risk_check.v4.retry') }}</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 手機底部撥打列 -->
    <nav data-testid="risk-call-bar" :aria-label="t('common.v4.call_now')" class="sticky bottom-0 z-[6] flex h-16 border-t border-foundation-gray bg-paper md:hidden">
      <a href="tel:0287585858" class="flex flex-1 items-center justify-center bg-foundation-orange text-[19px] font-bold text-white no-underline">{{ t('service_risk_check.v4.mobile_call') }}</a>
    </nav>
  </div>
</template>
