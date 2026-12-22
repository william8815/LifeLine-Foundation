<script setup>
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const languages = [
  { code: 'zh-TW', label: '繁' },
  { code: 'zh-CN', label: '简' },
]

const switchLanguage = (langCode) => {
  locale.value = langCode
  // 儲存到 localStorage
  if (typeof window !== 'undefined') {
    localStorage.setItem('locale', langCode)
  }
}
</script>

<template>
  <div role="group" :aria-label="t('nav.v4.language')" class="flex">
    <button
      v-for="lang in languages"
      :key="lang.code"
      type="button"
      :aria-pressed="locale === lang.code"
      class="v4-mono flex h-9 w-9 items-center justify-center border border-foundation-blue text-sm font-semibold -ml-px first:ml-0"
      :class="locale === lang.code ? 'bg-foundation-blue text-white' : 'bg-paper text-foundation-blue hover:bg-foundation-beige'"
      @click="switchLanguage(lang.code)"
    >
      {{ lang.label }}
    </button>
  </div>
</template>
