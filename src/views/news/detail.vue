<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { formatFBNews } from '@/utils/formatFBNews'
import { postTitle, postCover, postKind, dotDate, FB_PAGE_URL } from '@/utils/news/postView'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4Slot from '@/components/v4/V4Slot.vue'

const { t } = useI18n()
const K = 'news.v4.'

const route = useRoute()
const router = useRouter()

// Mock logic to "fetch" news based on ID (using the same data structure as index.vue)
const newsItem = ref({})
const isLoadingNews = ref(false)
const newsError = ref(null)
const fetched = ref(false)
onMounted(async()=> {
  await initPostItem()
  fetched.value = true
})
async function initPostItem() {
  isLoadingNews.value = true
  newsError.value = null

  try {
    // Facebook Graph API 設定
    const BASE_URL = "https://graph.facebook.com/v19.0"
    const TWEET_ID = route?.query?.id || ""
    const ACCESS_TOKEN = "EAAMIs5yrlVIBQbZCHqjV0t5KZBGVivehw9tMQi5gZBNZAMDeNH9OPfnGjPwzcDJaMRA0ZBUy92JdmmNYihNOfeqxUlRoI2kLAOiUHZBEAVM4cP7AJKAqR3eolAnMDcCtmg6EhYFo1eCqbAs90vxG89H4si5lKnbfQA8eLbgUjn7ZAr1epqHIOzyF2StqlcddJZC6c4ZCs"
    const FIELDS = "id,message,full_picture,created_time,permalink_url,attachments{media_type,media,url},status_type"
    
    // 建構 API URL
    const apiUrl = `${BASE_URL}/${TWEET_ID}?access_token=${ACCESS_TOKEN}&fields=${FIELDS}`
    
    // 發送 GET 請求
    const response = await fetch(apiUrl)
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json()
    const formattedData = formatFBNews([data])
    console.log(formattedData)
    newsItem.value = {
      ...formattedData[0],
      imageLoaded: false,
    }
  } catch (error) {
    console.error('Failed to fetch Facebook posts:', error)
    newsError.value = error.message
  } finally {
    isLoadingNews.value = false
  }
}

const goBack = () => {
  router.push('/news')
}

// 分享功能
const handleShare = async () => {
  const shareData = {
    title: '生命連線基金會 - 最新消息',
    text: newsItem.value.message.substring(0, 100) + '...',
    url: newsItem.value.permalink_url
  }

  try {
    // 檢查瀏覽器是否支援 Web Share API
    if (navigator.share) {
      await navigator.share(shareData)
      console.log('分享成功')
    } else {
      // 降級方案：複製連結到剪貼簿
      await navigator.clipboard.writeText(window.location.href)
      console.log('連結已複製到剪貼簿！')
    }
  } catch (error) {
    // 使用者取消分享或發生錯誤
    if (error.name !== 'AbortError') {
      console.error('分享失敗:', error)
      // 最終降級方案：嘗試複製連結
      try {
        await navigator.clipboard.writeText(window.location.href)
        console.log('連結已複製到剪貼簿！')
      } catch (clipboardError) {
        console.error('複製失敗:', clipboardError)
      }
    }
  }
}

onMounted(() => {
  window.scrollTo(0, 0)
})

// ── v4 版面 ──────────────────────────────
// 狀態：抓到貼文 → ok；抓取失敗或貼文被 formatFBNews 濾掉 → error；其餘（含預渲染）→ loading
const status = computed(() => {
  if (newsItem.value.id) return 'ok'
  if (newsError.value || fetched.value) return 'error'
  return 'loading'
})
const title = computed(() => postTitle(newsItem.value))
const cover = computed(() => postCover(newsItem.value))
const date = computed(() => dotDate(newsItem.value.created_time))
const mediaText = computed(() => {
  const kind = postKind(newsItem.value)
  const photos = (newsItem.value.media || []).filter((m) => m.type === 'photo').length
  if (kind === 'video') return t(K + 'media_video')
  if (kind === 'photo') return `${t(K + 'media_photo')} · ${photos || 1} ${t(K + 'unit_photo')}`
  return t(K + 'media_text')
})
// 相簿：附件超過一個、或含影片時才顯示。
// 上方已用封面照（Facebook 的 full_picture 就是第一張照片，網址和附件不同無法比對），相簿跳過第一張照片
const gallery = computed(() => {
  const media = newsItem.value.media || []
  if (media.length < 2 && !media.some((m) => m.type === 'video')) return []
  const firstPhoto = cover.value ? media.findIndex((m) => m.type === 'photo') : -1
  return media.filter((m, i) => i !== firstPhoto).map((m) => ({
    img: m.src || m.thumbnail || '',
    href: m.type === 'video' ? m.source || m.url : m.src || m.url,
    video: m.type === 'video',
    label: m.type === 'video' ? 'VIDEO' : 'PHOTO',
  }))
})
const copied = ref(false)
const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch (error) {
    console.error('複製失敗:', error)
  }
}
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />

    <!-- 返回列 -->
    <div class="relative z-[1] grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
      <RouterLink to="/news" class="v4-paper col-[2/3] flex min-h-14 items-center gap-2 self-start text-[15px] font-bold underline underline-offset-[5px] lg:px-6">← {{ t(K + 'back') }}</RouterLink>
      <p class="v4-mono v4-paper col-[2/3] m-0 hidden min-h-14 items-center text-[13px] md:flex lg:col-[3/4] lg:row-start-1 lg:px-6">
        <RouterLink to="/" class="underline underline-offset-4">{{ t(K + 'home') }}</RouterLink>&nbsp;/&nbsp;<RouterLink to="/news" class="underline underline-offset-4">{{ t(K + 'section') }}</RouterLink><template v-if="status === 'ok'">&nbsp;/&nbsp;{{ date }}</template>
      </p>
    </div>

    <!-- 正文 -->
    <article v-if="status === 'ok'">
      <header v-reveal class="v4-sec">
        <V4CrossRow />
        <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
          <dl class="v4-paper col-[2/3] m-0 grid grid-cols-2 gap-3.5 pt-8 text-sm md:grid-cols-3 lg:grid-cols-1 lg:self-start lg:px-6 lg:pt-10">
            <div><dt class="v4-mono text-[11px]">DATE {{ t(K + 'meta_date') }}</dt><dd class="v4-mono m-0 mt-0.5 text-[15px]">{{ date }}</dd></div>
            <div><dt class="v4-mono text-[11px]">MEDIA {{ t(K + 'meta_media') }}</dt><dd class="m-0 mt-0.5">{{ mediaText }}</dd></div>
            <div v-if="newsItem.tags.length" class="col-span-2 md:col-span-1"><dt class="v4-mono text-[11px]">TAG</dt><dd class="m-0 mt-0.5 [overflow-wrap:anywhere]">{{ newsItem.tags.map((x) => '#' + x).join(' ') }}</dd></div>
          </dl>
          <div class="v4-paper col-[2/3] flex flex-col gap-5 pb-9 pt-6 lg:col-[3/4] lg:px-6 lg:pt-10">
            <span class="v4-mono text-xs md:text-[13px]">07 / {{ t(K + 'section') }} — FACEBOOK POST</span>
            <h1 class="m-0 max-w-[16em] font-serif text-[30px] font-black leading-[1.3] [overflow-wrap:anywhere] md:text-[48px] lg:text-[64px]">{{ title }}</h1>
          </div>
        </div>
      </header>

      <div v-reveal class="v4-sec">
        <V4CrossRow />
        <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
          <div data-testid="news-share" class="col-[2/3] flex flex-col bg-paper pt-8 md:flex-row md:flex-wrap md:items-end lg:flex-col lg:items-stretch lg:self-start lg:px-6" role="group" :aria-label="t(K + 'share')">
            <span class="v4-mono mb-2.5 text-[11px] md:mb-0 md:mr-4 md:self-center lg:mb-2.5 lg:mr-0 lg:self-start">SHARE {{ t(K + 'share') }}</span>
            <button type="button" class="news-sh" @click="handleShare">{{ t(K + 'share_this') }} <span aria-hidden="true">↗</span></button>
            <button type="button" class="news-sh" @click="copyLink">{{ copied ? t(K + 'copied') : t(K + 'copy_link') }} <span aria-hidden="true">⧉</span></button>
            <a :href="newsItem.permalink_url" target="_blank" rel="noopener" class="news-sh no-underline">{{ t(K + 'view_fb') }} <span aria-hidden="true">↗</span></a>
          </div>
          <figure v-if="cover" class="col-[2/3] m-0 bg-paper pt-8 lg:col-[3/4] lg:px-6">
            <img data-testid="news-hero-img" :src="cover" :alt="title" class="block max-h-[620px] w-full border border-foundation-gray bg-paper object-contain" />
            <figcaption class="v4-mono mt-2.5 text-xs">FIG.01 — {{ title }}</figcaption>
          </figure>
        </div>
      </div>

      <div class="relative z-[1] grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_58.3333%_18.3333%_5%]">
        <div class="col-[2/3] flex flex-col gap-5 bg-paper pb-10 pt-10 text-base leading-[2] md:text-lg lg:col-[3/4] lg:px-6 lg:pb-14">
          <div class="news-body [overflow-wrap:anywhere]" v-html="newsItem.formattedMessage" />
          <p v-if="newsItem.tags.length" class="v4-mono m-0 text-sm">{{ newsItem.tags.map((x) => '#' + x).join(' ') }}</p>
        </div>
        <aside class="col-[2/3] flex flex-col gap-3 border-t border-foundation-gray bg-paper pb-10 pt-6 lg:col-[4/5] lg:border-l lg:border-t-0 lg:px-6 lg:pt-10">
          <span class="v4-mono text-[11px]">NOTE {{ t(K + 'note') }}</span>
          <p class="m-0 text-sm leading-[1.85]">{{ t(K + 'note_text') }}</p>
        </aside>
      </div>

      <section v-reveal v-if="gallery.length" class="v4-sec" :aria-label="t(K + 'gallery')">
        <V4CrossRow />
        <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
          <p class="v4-mono v4-paper col-[2/3] m-0 pt-8 text-[13px] lg:px-6">GALLERY {{ t(K + 'gallery') }}</p>
          <ul class="col-[2/3] m-0 grid list-none grid-cols-2 gap-4 bg-paper p-0 pb-12 pt-6 md:grid-cols-3 md:gap-6 lg:col-[3/4] lg:px-6 lg:pt-8">
            <li v-for="(m, i) in gallery" :key="i" class="flex flex-col gap-2">
              <a :href="m.href" target="_blank" rel="noopener" class="relative block">
                <img v-if="m.img" :src="m.img" :alt="m.label" loading="lazy" class="block aspect-[4/3] w-full border border-foundation-gray object-cover" />
                <V4Slot v-else :label="m.label" />
                <span v-if="m.video" class="absolute bottom-0 left-0 bg-foundation-blue px-3 py-1.5 text-sm font-bold text-white">▶ {{ t(K + 'video_label') }}</span>
              </a>
              <span class="v4-mono text-xs">FIG.{{ String(i + 2).padStart(2, '0') }}</span>
            </li>
          </ul>
        </div>
      </section>
    </article>

    <!-- 載入中（預渲染也落在這裡） -->
    <section v-reveal v-else-if="status === 'loading'" class="v4-sec" aria-busy="true">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">LOADING…</p>
        <div class="col-[2/3] flex flex-col gap-[18px] bg-paper pb-16 pt-6 lg:col-[3/4] lg:px-6 lg:pt-10">
          <h1 class="m-0 font-serif text-[30px] font-black leading-[1.3] md:text-[48px]">{{ t(K + 'detail_loading_title') }}</h1>
          <span class="v4-mono text-[13px]">{{ t(K + 'detail_loading') }}</span>
          <div class="h-14 w-[70%] border border-foundation-gray" />
          <div class="h-[240px] border border-foundation-gray md:h-[400px]" />
          <div class="h-[18px] border border-foundation-gray" />
          <div class="h-[18px] w-[85%] border border-foundation-gray" />
        </div>
      </div>
    </section>

    <!-- 載入失敗 -->
    <section v-else v-reveal class="v4-sec" data-testid="news-error">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">ERROR</p>
        <div class="col-[2/3] bg-paper pb-20 pt-6 lg:col-[3/4] lg:px-6 lg:pb-24 lg:pt-10">
          <div class="flex flex-col items-start gap-5 border border-foundation-blue p-6 md:p-10">
            <h1 class="m-0 font-serif text-[30px] font-black leading-[1.35] md:text-[48px]">{{ t(K + 'detail_error_title_a') }}<span class="bg-foundation-beige">{{ t(K + 'detail_error_title_hl') }}</span>。</h1>
            <p class="m-0 max-w-[40em] text-base leading-[1.9] md:text-[17px]">{{ t(K + 'detail_error_text') }}</p>
            <div class="flex flex-wrap items-center gap-6">
              <RouterLink to="/news" class="inline-flex h-14 items-center bg-foundation-blue px-7 text-[17px] font-bold text-white no-underline hover:bg-[#1a3895]">{{ t(K + 'back') }}</RouterLink>
              <a :href="FB_PAGE_URL" target="_blank" rel="noopener" class="v4-link">{{ t(K + 'go_fb') }} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.news-sh {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 48px;
  padding: 0 14px;
  border: 1px solid #1e40af;
  margin-top: -1px;
  background: #faf9f6;
  color: #1e40af;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
@media (min-width: 768px) and (max-width: 1023px) {
  .news-sh { margin-top: 0; margin-left: -1px; }
}
.news-sh:hover { background: #ffdc8c; }
.news-body :deep(a) { color: #1e40af; text-decoration: underline; text-underline-offset: 4px; }
.news-body :deep(a:hover) { background: #ffdc8c; }
</style>
