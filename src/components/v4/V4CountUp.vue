<script setup>
// 統計數字跳動：預渲染與無 JS 時就是最終值；進入畫面才從 0 跑到目標值（1.2 秒）
// 螢幕報讀只讀 sr-only 的最終值，動態數字 aria-hidden
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { motionAllowed } from '@/directives/reveal.js'

const props = defineProps({ value: { type: String, required: true } })
const root = ref(null)
const display = ref(props.value)
let io = null
let raf = 0

onMounted(() => {
  const m = props.value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/)
  if (!m || !motionAllowed() || root.value.getBoundingClientRect().top < window.innerHeight) return
  const [, pre, num, suf] = m
  const target = parseFloat(num)
  const dec = (num.split('.')[1] || '').length
  display.value = pre + (0).toFixed(dec) + suf
  io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 1200)
        display.value = pre + (target * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suf
        if (p < 1) raf = requestAnimationFrame(step)
        else display.value = props.value
      }
      raf = requestAnimationFrame(step)
    },
    { threshold: 0.4 }
  )
  io.observe(root.value)
})
onBeforeUnmount(() => {
  if (io) io.disconnect()
  cancelAnimationFrame(raf)
})
</script>

<template>
  <span ref="root" data-testid="count-up" class="[font-variant-numeric:tabular-nums]">
    <span aria-hidden="true">{{ display }}</span><span class="sr-only">{{ value }}</span>
  </span>
</template>
