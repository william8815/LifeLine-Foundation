<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead, useSeoMeta } from '@unhead/vue'
import { formatFBNews } from '@/utils/formatFBNews'
import { postTitle, postSummary, postCover, postKind, dotDate, FB_PAGE_URL } from '@/utils/news/postView'
import V4Guides from '@/components/v4/V4Guides.vue'
import V4CrossRow from '@/components/v4/V4CrossRow.vue'
import V4TextCover from '@/components/v4/V4TextCover.vue'

const { t } = useI18n()
const K = 'news.v4.'

// SEO Metadata
useHead({
  title: '最新消息 | 生命連線基金會 LifeLine Foundation - 掌握健康與關懷動態',
  meta: [
    { 
      name: 'keywords', 
      content: '最新消息, 生命連線消息, 健康衛教, 銀髮活動, 基金會公告, 長輩照護資訊, 醫療新聞, 社會公益動態' 
    }
  ]
})

useSeoMeta({
  title: '最新消息 | 生命連線基金會 LifeLine Foundation - 掌握健康與關懷動態',
  description: '隨時掌握生命連線基金會的最即時動態。我們提供專業的健康衛教資訊、基金會重要公告、活動花絮以及長輩照護資源。透過新聞分享，將「厚澤民生」的愛心傳遞到每個角落。',
  ogTitle: '最新消息 - 掌握健康衛教與基金會動態 | 生命連線基金會',
  ogDescription: '廿年專業背景，守護百萬生命。獲取最新的健康衛教資訊與基金會活動公告。',
  twitterCard: 'summary_large_image',
  twitterTitle: '最新消息 | 生命連線基金會 LifeLine Foundation',
  twitterDescription: '掌握最新的健康衛教與基金會動態。'
})

const allNews = ref([])
const newsList = ref([])
const isLoadingNews = ref(false)
const isLoadedNews = ref(false)
const newsError = ref(null)
const currentPage = ref(1)
const pageData = ref({
  size: 12,
  total: null,
})
onMounted(async()=> {
  await initPosts()
})
async function initPosts() {
  isLoadingNews.value = true
  newsError.value = null

  try {
    // Facebook Graph API 設定
    const BASE_URL = "https://graph.facebook.com"
    const PAGE_ID = "211410289347262"
    const ACCESS_TOKEN = "EAAMIs5yrlVIBQbZCHqjV0t5KZBGVivehw9tMQi5gZBNZAMDeNH9OPfnGjPwzcDJaMRA0ZBUy92JdmmNYihNOfeqxUlRoI2kLAOiUHZBEAVM4cP7AJKAqR3eolAnMDcCtmg6EhYFo1eCqbAs90vxG89H4si5lKnbfQA8eLbgUjn7ZAr1epqHIOzyF2StqlcddJZC6c4ZCs"
    const FIELDS = "id,message,full_picture,created_time,permalink_url,attachments{media_type,media,url},status_type"
    
    // 建構 API URL
    const apiUrl = `${BASE_URL}/${PAGE_ID}/posts?access_token=${ACCESS_TOKEN}&fields=${FIELDS}`
    
    // 發送 GET 請求
    const response = await fetch(apiUrl)
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json()
    
    // 採用分頁處理 (先做 format 處理，9 筆為一頁)
    if (data?.data?.length) {
      pageData.value.total = Math.ceil(data.data.length / pageData.value.size)
      allNews.value = formatFBNews(data.data)
      newsList.value = allNews.value.slice((currentPage.value - 1) * pageData.value.size, currentPage.value * pageData.value.size)
      console.log(pageData.value)
    } 
  } catch (error) {
    console.error('Failed to fetch Facebook posts:', error)
    newsError.value = error.message
  } finally {
    isLoadingNews.value = false
    isLoadedNews.value = true
  }
}

const changePage = (page) => {
  currentPage.value = page
  newsList.value = allNews.value.slice((currentPage.value - 1) * pageData.value.size, currentPage.value * pageData.value.size)
}

// ── v4 版面 ──────────────────────────────
// 標籤篩選與「載入更多」：changePage 照舊翻頁，畫面顯示到目前頁為止的累積結果
const activeTag = ref('')
const tags = computed(() => {
  const count = {}
  allNews.value.forEach((n) => n.tags.forEach((tag) => { count[tag] = (count[tag] || 0) + 1 }))
  return Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 6)
})
const pickTag = (tag) => {
  activeTag.value = tag
  changePage(1)
}
const filtered = computed(() => (activeTag.value ? allNews.value.filter((n) => n.tags.includes(activeTag.value)) : allNews.value))
const visible = computed(() =>
  filtered.value.slice(0, currentPage.value * pageData.value.size).map((n, i) => ({
    ...n,
    no: String(i + 1).padStart(3, '0'),
    title: postTitle(n),
    summary: postSummary(n),
    cover: postCover(n),
    kind: postKind(n),
    date: dotDate(n.created_time),
    to: `/news-detail?id=${n.id}`,
  })),
)
const cover = computed(() => visible.value[0])
const side = computed(() => visible.value.slice(1, 3))
const rows = computed(() => visible.value.slice(3))
const moreCount = computed(() => Math.min(pageData.value.size, filtered.value.length - visible.value.length))
const status = computed(() => {
  if (newsError.value) return 'error'
  if (!isLoadedNews.value) return 'loading'
  return allNews.value.length ? 'ok' : 'empty'
})
const issue = computed(() => (allNews.value[0] ? dotDate(allNews.value[0].created_time).slice(0, 7) : ''))
const KIND_LABEL = { photo: 'PHOTO', video: 'VIDEO', text: 'TEXT' }
</script>

<template>
  <div class="v4-page">
    <V4Guides animate />

    <!-- 刊頭 -->
    <section class="relative z-[1]" aria-labelledby="news-h1">
      <p aria-hidden="true" class="v4-mono absolute left-[1.9%] top-12 m-0 hidden text-[11px] [writing-mode:vertical-rl] lg:block">FACEBOOK · SYNC</p>
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <div class="v4-paper col-[2/3] flex flex-col gap-3 pt-8 lg:px-6 lg:py-12">
          <span class="v4-mono text-xs md:text-[13px]">07 / {{ t(K + 'section') }}</span>
          <span class="text-sm leading-[1.8] md:text-[15px]">{{ t(K + 'sync_note') }}</span>
        </div>
        <div class="col-[2/3] flex flex-col gap-6 pb-10 pt-6 lg:col-[3/4] lg:flex-row lg:items-end lg:justify-between lg:px-6 lg:pb-10 lg:pt-9">
          <h1 id="news-h1" class="v4-paper m-0 self-start font-serif text-[64px] font-black leading-none md:text-[96px] lg:text-[clamp(96px,10vw,144px)]">
            <span class="v4-line"><span>{{ t(K + 'title_a') }}</span></span><br /><span class="v4-line"><span style="--ld: 160ms"><span class="whitespace-nowrap"><span class="inline-block bg-foundation-beige px-[.04em] leading-none">{{ t(K + 'title_hl') }}</span>{{ t(K + 'title_b') }}</span></span></span>
          </h1>
          <div class="v4-paper flex flex-col items-start gap-4 lg:items-end">
            <span v-if="status === 'ok'" class="v4-mono text-[13px]">ISSUE {{ issue }} · {{ allNews.length }} {{ t(K + 'count') }}</span>
            <a :href="FB_PAGE_URL" target="_blank" rel="noopener" class="v4-link">{{ t(K + 'follow') }} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- 載入中：灰線骨架，無動畫 -->
    <section v-reveal v-if="status === 'loading'" class="v4-sec" aria-busy="true" :aria-label="t(K + 'loading')">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">LOADING…</p>
        <div class="col-[2/3] flex flex-col gap-[18px] bg-paper pb-16 pt-6 lg:col-[3/4] lg:px-6 lg:pt-10">
          <span class="v4-mono text-[13px]">{{ t(K + 'loading') }}</span>
          <div class="h-[240px] border border-foundation-gray md:h-[400px]" />
          <div class="h-14 w-[70%] border border-foundation-gray" />
          <div class="h-[18px] border border-foundation-gray" />
          <div class="h-[18px] w-[85%] border border-foundation-gray" />
        </div>
      </div>
    </section>

    <!-- 載入失敗 -->
    <section v-reveal v-else-if="status === 'error'" class="v4-sec" data-testid="news-error" aria-labelledby="news-err">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">ERROR</p>
        <div class="col-[2/3] bg-paper pb-20 pt-6 lg:col-[3/4] lg:px-6 lg:pb-24 lg:pt-10">
          <div class="flex flex-col items-start gap-5 border border-foundation-blue p-6 md:p-10">
            <h2 id="news-err" class="m-0 font-serif text-[30px] font-black leading-[1.35] md:text-[48px]">{{ t(K + 'error_title_a') }}<span class="bg-foundation-beige">{{ t(K + 'error_title_hl') }}</span>。</h2>
            <p class="m-0 max-w-[40em] text-base leading-[1.9] md:text-[17px]">{{ t(K + 'error_text') }}</p>
            <a :href="FB_PAGE_URL" target="_blank" rel="noopener" class="inline-flex h-14 items-center bg-foundation-blue px-7 text-[17px] font-bold text-white no-underline hover:bg-[#1a3895]">{{ t(K + 'go_fb') }} <span aria-hidden="true" class="ml-2">↗</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- 空清單 -->
    <section v-reveal v-else-if="status === 'empty'" class="v4-sec" aria-labelledby="news-empty">
      <V4CrossRow />
      <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
        <p class="v4-mono v4-paper col-[2/3] m-0 pt-10 text-[13px] lg:px-6">EMPTY</p>
        <div class="col-[2/3] flex flex-col items-start gap-5 bg-paper pb-20 pt-6 lg:col-[3/4] lg:px-6 lg:pb-24 lg:pt-14">
          <h2 id="news-empty" class="m-0 font-serif text-[30px] font-black leading-[1.35] md:text-[48px]">{{ t(K + 'empty_title_a') }}<span class="bg-foundation-beige">{{ t(K + 'empty_title_hl') }}</span></h2>
          <p class="m-0 max-w-[40em] text-base leading-[1.9] md:text-[17px]">{{ t(K + 'empty_text') }}</p>
          <a :href="FB_PAGE_URL" target="_blank" rel="noopener" class="inline-flex h-14 items-center bg-foundation-blue px-7 text-[17px] font-bold text-white no-underline hover:bg-[#1a3895]">{{ t(K + 'go_fb') }} <span aria-hidden="true" class="ml-2">↗</span></a>
        </div>
      </div>
    </section>

    <template v-else>
      <!-- 標籤篩選 -->
      <div v-reveal v-if="tags.length" class="v4-sec">
        <V4CrossRow />
        <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
          <p class="v4-mono v4-paper col-[2/3] m-0 self-center pt-6 text-xs lg:px-6 lg:pt-0">FILTER</p>
          <div class="col-[2/3] flex flex-wrap bg-paper py-4 pl-px lg:col-[3/4] lg:px-6" role="group" :aria-label="t(K + 'filter_label')">
            <button
              v-for="tag in ['', ...tags]"
              :key="tag || 'all'"
              type="button"
              class="v4-mono -ml-px -mt-px inline-flex h-11 items-center border border-foundation-blue px-4 text-sm"
              :class="activeTag === tag ? 'bg-foundation-beige' : 'bg-paper hover:bg-foundation-beige'"
              :aria-pressed="activeTag === tag"
              @click="pickTag(tag)"
            >{{ tag ? '#' + tag : t(K + 'filter_all') }}</button>
          </div>
        </div>
      </div>

      <!-- 主打：最新一則＋側欄兩則 -->
      <section v-reveal v-if="cover" class="v4-sec" :aria-label="t(K + 'cover')">
        <V4CrossRow />
        <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_46.6667%_30%_5%]">
          <p class="v4-mono v4-paper col-[2/3] m-0 pt-8 text-[13px] lg:px-6 lg:pt-10">COVER {{ t(K + 'cover') }}</p>
          <RouterLink :to="cover.to" data-testid="news-item" class="news-ft group col-[2/3] flex min-w-0 flex-col gap-4 bg-paper pb-10 pt-5 no-underline lg:col-[3/4] lg:px-6 lg:pb-12 lg:pt-10">
            <img v-if="cover.cover" :src="cover.cover" :alt="t(K + 'img_alt')" class="block aspect-[4/3] w-full border border-foundation-gray object-cover lg:aspect-auto lg:h-[400px]" />
            <V4TextCover v-else :label="KIND_LABEL[cover.kind]" :text="cover.summary || cover.title" />
            <span class="v4-mono text-xs md:text-[13px]">No.{{ cover.no }} · {{ cover.date }}<template v-if="cover.tags.length"> · #{{ cover.tags[0] }}</template></span>
            <span data-testid="news-title" class="news-t font-serif text-[26px] font-black leading-[1.4] md:text-[40px]"><span class="t">{{ cover.title }}</span></span>
            <span v-if="cover.summary" class="line-clamp-3 text-base leading-[1.9] [overflow-wrap:anywhere] md:text-[17px]">{{ cover.summary }}</span>
            <span class="v4-golink self-start"><span class="v4-golink__label">{{ t(K + 'read_more') }}</span><span data-v4-go aria-hidden="true" class="v4-go">→</span></span>
          </RouterLink>
          <div v-if="side.length" class="col-[2/3] flex min-w-0 flex-col bg-paper pb-10 lg:col-[4/5] lg:border-l lg:border-foundation-gray lg:px-6 lg:pb-12 lg:pt-10">
            <RouterLink
              v-for="(n, i) in side"
              :key="n.id"
              :to="n.to"
              data-testid="news-item"
              class="news-ft group flex flex-col gap-2.5 border-foundation-gray no-underline"
              :class="i === 0 ? 'border-t pt-7 pb-7 lg:border-b lg:border-t-0 lg:pt-0' : 'border-t pt-7 lg:border-t-0'"
            >
              <img v-if="n.cover" :src="n.cover" :alt="t(K + 'img_alt')" loading="lazy" class="block aspect-[16/9] w-full border border-foundation-gray object-cover lg:aspect-auto lg:h-[200px]" />
              <V4TextCover v-else :label="KIND_LABEL[n.kind]" :text="n.summary || n.title" ratio="16 / 9" />
              <span class="v4-mono text-xs">No.{{ n.no }} · {{ n.date }}</span>
              <span class="flex items-start justify-between gap-3">
                <span data-testid="news-title" class="news-t font-serif text-xl font-bold leading-[1.5] md:text-2xl"><span class="t">{{ n.title }}</span></span>
                <span data-v4-go aria-hidden="true" class="v4-go mt-0.5">→</span>
              </span>
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- 目錄：更早的消息 -->
      <section v-reveal v-if="rows.length" class="v4-sec" :aria-label="t(K + 'earlier')">
        <V4CrossRow />
        <div class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
          <p class="v4-mono v4-paper col-[2/3] m-0 pt-8 text-[13px] lg:px-6 lg:pt-10">INDEX {{ t(K + 'earlier') }}</p>
          <div class="col-[2/3] bg-paper pb-14 pt-4 lg:col-[3/4] lg:px-6 lg:pt-6">
            <div aria-hidden="true" class="v4-mono hidden grid-cols-[64px_120px_minmax(0,1fr)_180px] gap-x-6 border-b border-foundation-blue py-3 text-xs md:grid">
              <span>NO.</span><span>DATE</span><span>ENTRY</span><span>MEDIA</span>
            </div>
            <RouterLink
              v-for="n in rows"
              :key="n.id"
              :to="n.to"
              data-testid="news-item"
              class="news-ft v4-tap grid grid-cols-[40px_minmax(0,1fr)_88px] items-center gap-x-3 border-b border-foundation-gray py-5 no-underline hover:bg-foundation-beige active:bg-foundation-beige md:grid-cols-[64px_120px_minmax(0,1fr)_180px] md:gap-x-6"
            >
              <span class="v4-mono text-xs md:text-sm">{{ n.no }}</span>
              <span class="v4-mono hidden text-sm md:block">{{ n.date }}</span>
              <span class="flex min-w-0 flex-col gap-1.5">
                <span class="v4-mono text-[11px] md:hidden">{{ n.date }}</span>
                <span data-testid="news-title" class="news-t font-serif text-lg font-bold leading-[1.5] md:text-xl"><span class="t">{{ n.title }}</span></span>
                <span v-if="n.summary" class="hidden truncate text-sm md:block">{{ n.summary }}</span>
              </span>
              <img v-if="n.cover" :src="n.cover" :alt="t(K + 'img_alt')" loading="lazy" class="block aspect-[4/3] w-full border border-foundation-gray object-cover" />
              <V4TextCover v-else :label="KIND_LABEL[n.kind]" compact />
            </RouterLink>
            <div v-if="moreCount > 0" class="flex justify-center pt-10">
              <button type="button" class="inline-flex h-14 items-center gap-3 border border-foundation-blue bg-paper px-8 text-[17px] font-bold hover:bg-foundation-beige" @click="changePage(currentPage + 1)">
                <span class="v4-mono text-xs">+{{ String(moreCount).padStart(2, '0') }}</span>{{ t(K + 'load_more') }}
              </button>
            </div>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.news-t {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.news-ft:hover .t,
.news-ft:focus-visible .t {
  background: #ffdc8c;
}
</style>
