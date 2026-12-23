<script setup>
// 沒有圖片的消息（多半是純文字公告）用的「文字卡」：取代空白交叉框，避免看起來像圖片壞掉
// 大尺寸顯示內文摘要；compact（列表右側小縮圖）只顯示類型
import { useI18n } from 'vue-i18n'

defineProps({
  label: { type: String, default: 'TEXT' },
  text: { type: String, default: '' },
  ratio: { type: String, default: '4 / 3' },
  compact: { type: Boolean, default: false },
})
const { t } = useI18n()
</script>

<template>
  <div
    data-testid="text-cover"
    aria-hidden="true"
    class="flex overflow-hidden border border-foundation-blue bg-paper"
    :class="compact ? 'items-center justify-center' : 'flex-col justify-between gap-3 p-5 md:p-6'"
    :style="{ aspectRatio: ratio }"
  >
    <span class="v4-mono text-[11px] md:text-xs">{{ label }}<template v-if="!compact && label === 'TEXT'"> · {{ t('common.v4.text_post') }}</template></span>
    <p v-if="!compact && text" class="m-0 line-clamp-4 font-serif text-lg font-bold leading-[1.6] [overflow-wrap:anywhere] md:text-xl">{{ text }}</p>
    <span v-if="!compact" class="block h-0.5 w-10 bg-foundation-lightblue" />
  </div>
</template>
