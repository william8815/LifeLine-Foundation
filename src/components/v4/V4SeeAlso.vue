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
  <section class="v4-sec v4-grid" :aria-label="t('common.v4.see_also')">
    <V4CrossRow />
    <p class="v4-mono col-[2/3] m-0 pt-7 text-xs md:col-[2/3] md:pt-8">SEE ALSO</p>
    <div class="col-[1/-1] grid md:col-[3/-1] md:grid-cols-[1fr_1fr_1.05fr]">
      <RouterLink
        v-for="s in others"
        :key="s.id"
        :to="s.to"
        class="group block border-t border-foundation-gray px-7 py-6 no-underline md:border-t-0 md:px-4 md:py-8 first:md:pl-0"
        :class="s.id === 'home-care' ? 'bg-foundation-blue text-white md:!pl-4' : ''"
      >
        <span class="v4-mono block text-xs">{{ s.code }}</span>
        <span class="mt-3 block font-serif text-[22px] font-bold" :class="s.id === 'home-care' ? '' : 'group-hover:bg-foundation-beige'">
          {{ t(s.name) }} <span aria-hidden="true">→</span>
        </span>
        <span class="mt-2 block text-[13px]">{{ t(s.desc) }}</span>
      </RouterLink>
    </div>
  </section>
</template>
