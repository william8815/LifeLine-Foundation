<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import V4CrossRow from './V4CrossRow.vue'

const props = defineProps({
  current: { type: String, required: true, validator: (v) => ['emergency', 'fall', 'tracking', 'home-care'].includes(v) },
})
const { t } = useI18n()
const ALL = [
  { id: 'emergency', code: 'S-01', to: '/service-emergency', name: 'nav.service_emergency', desc: 'common.v4.emergency_desc' },
  { id: 'fall', code: 'S-02', to: '/service-fall-detection', name: 'nav.service_fall_detection', desc: 'common.v4.fall_desc' },
  { id: 'tracking', code: 'S-03', to: '/service-tracking', name: 'nav.service_tracking', desc: 'common.v4.tracking_desc' },
  { id: 'home-care', code: 'S-04', to: '/service-home-care', name: 'nav.service_home_care', desc: 'common.v4.home_care_desc' },
]
const others = computed(() => ALL.filter((s) => s.id !== props.current))
</script>

<template>
  <section v-reveal class="v4-sec v4-grid" :aria-label="t('common.v4.see_also')">
    <V4CrossRow />
    <p class="v4-mono col-[2/3] m-0 pt-7 text-xs md:col-[2/3] md:pt-8">SEE ALSO</p>
    <!-- 每項是整塊可點的卡片：右側箭頭方塊＋移上或按下時米黃底 -->
    <div class="col-[1/-1] grid md:col-[3/-1] md:grid-cols-[1fr_1fr_1.05fr]">
      <RouterLink
        v-for="s in others"
        :key="s.id"
        :to="s.to"
        class="v4-tap group flex items-start justify-between gap-4 border-t border-foundation-gray px-7 py-6 no-underline hover:bg-foundation-beige active:bg-foundation-beige md:border-l md:border-t-0 md:px-5 md:py-8"
        :class="s.id === 'home-care' ? 'bg-foundation-blue text-white hover:text-foundation-blue active:text-foundation-blue' : 'bg-paper'"
      >
        <span class="flex flex-col">
          <span class="v4-mono block text-xs">{{ s.code }}</span>
          <span class="mt-3 block font-serif text-[22px] font-bold">{{ t(s.name) }}</span>
          <span class="mt-2 block text-[13px]">{{ t(s.desc) }}</span>
        </span>
        <span
          data-v4-go
          aria-hidden="true"
          class="v4-go mt-1"
          :class="s.id === 'home-care' ? '!bg-white !text-foundation-blue group-hover:!bg-foundation-blue group-hover:!text-white' : ''"
        >→</span>
      </RouterLink>
    </div>
  </section>
</template>
