<script setup>
import { ref, reactive, nextTick, computed, watch, onMounted } from 'vue'
import PageHeader from '../../components/layout/PageHeader.vue'
import { useHead, useSeoMeta } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/base/Icon.vue'
import HomeCareSurvey from '@/components/home-care/HomeCareSurvey.vue'

const { t, locale } = useI18n()
const isZh_TW = computed(() => locale.value === 'zh-TW')

// SEO Metadata
useHead({
  title: computed(() => t('service_home_care.seo.title')),
  meta: [
    { 
      name: 'keywords', 
      content: computed(() => t('service_home_care.seo.keywords'))
    }
  ]
})

useSeoMeta({
  title: computed(() => t('service_home_care.seo.title')),
  description: computed(() => t('service_home_care.seo.description')),
  ogTitle: computed(() => t('service_home_care.seo.og_title')),
  ogDescription: computed(() => t('service_home_care.seo.og_description')),
  ogImage: homeCare1,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => t('service_home_care.seo.twitter_title')),
  twitterDescription: computed(() => t('service_home_care.seo.twitter_description'))
})

// images
import homeCare1 from '@/assets/images/services/home-care1.png'
import homeCare1_cn from '@/assets/images/services/home-care1_cn.png'
import homeCare3_1 from '@/assets/images/services/home-care3_1.jpg'
import homeCare3_1_cn from "@/assets/images/services/home-care3_1_cn.png"
import homeCare3_2 from '@/assets/images/services/home-care3_2.jpg'
import homeCare3_3 from '@/assets/images/services/home-care3_3.jpg'
import homeCare3_4 from '@/assets/images/services/home-care3_4.jpg'
import homeCare3_5 from '@/assets/images/services/home-care3_5.jpg'
import homeCare3_6 from '@/assets/images/services/home-care3_6.jpg'
import homeCare3_7 from '@/assets/images/services/home-care3_7.jpg'
const homeCare1Loaded = ref(false)
const homeCare1_cnLoaded = ref(false)
const homeCare3_1Loaded = ref(false)
const homeCare3_1_cnLoaded = ref(false)
const homeCare3_2Loaded = ref(false)
const homeCare3_3Loaded = ref(false)
const homeCare3_4Loaded = ref(false)
const homeCare3_5Loaded = ref(false)
const homeCare3_6Loaded = ref(false)
const homeCare3_7Loaded = ref(false)

// Tab Management
const activeTab = ref('intro')
const tabs = computed(() => [
  { id: 'intro', name: t('service_home_care.tabs.intro'), icon: 'sparkles' },
  { id: 'performance', name: t('service_home_care.tabs.performance'), icon: 'trending-up' },
  { id: 'advantage', name: t('service_home_care.tabs.advantage'), icon: 'shield-check' },
  { id: 'survey', name: t('service_home_care.tabs.survey'), icon: 'clipboard-list' }
])

</script>

<template>
  <div class="bg-gray-50 min-h-screen pb-32">
    <PageHeader 
      :title="t('service_home_care.page_header.title')" 
      :subtitle="t('service_home_care.page_header.subtitle')"
    />

    <main class="container mx-auto px-4 md:px-8 -mt-10 md:-mt-20 relative z-30">
      <div class="flex flex-col lg:flex-row gap-8">
        
        <!-- Sidebar Navigation -->
        <aside class="lg:w-72 shrink-0">
          <div class="bg-white/90 backdrop-blur-xl rounded-[32px] p-4 shadow-2xl border border-white sticky top-24">
            <nav class="space-y-1.5">
              <button 
                v-for="tab in tabs" 
                :key="tab.id"
                @click="activeTab = tab.id"
                :class="[
                  'w-full flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-300 group',
                  activeTab === tab.id 
                    ? 'bg-foundation-blue text-white shadow-[0_10px_30px_rgba(30,64,175,0.2)]' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-foundation-blue'
                ]"
              >
                <span :class="[
                  'w-1.5 h-1.5 rounded-full transition-all duration-300',
                  activeTab === tab.id ? 'bg-foundation-beige scale-150' : 'bg-gray-300 group-hover:bg-foundation-beige'
                ]"></span>
                <span class="font-black tracking-widest text-sm text-left">{{ tab.name }}</span>
              </button>
            </nav>
          </div>
        </aside>

        <!-- Content Area -->
        <div class="flex-grow">
          <div class="bg-white rounded-[40px] shadow-[0_20px_100px_rgba(0,0,0,0.06)] p-6 lg:p-16 border border-gray-50 min-h-[700px] relative overflow-hidden">
            
            <transition name="fade-slide" mode="out-in">
              <!-- Tab 1: Intro -->
              <div v-if="activeTab === 'intro'" key="intro" class="space-y-16 animate-fade-in">
                <div class="max-w-4xl">
                  <span class="inline-block px-4 py-1.5 bg-foundation-orange/10 text-foundation-orange rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 border border-foundation-orange/10">{{ t('service_home_care.intro.badge') }}</span>
                  <h2 class="text-3xl md:text-5xl font-black text-foundation-blue leading-[1.15] mb-10">
                    <span class="text-foundation-lightblue relative inline-block">
                      {{ t('service_home_care.intro.title_line1') }}
                    </span>{{ t('service_home_care.intro.title_line2') }}
                  </h2>
                  <div class="prose prose-xl max-w-none text-gray-500 leading-relaxed font-medium space-y-8">
                    <p class="first-letter:text-5xl first-letter:font-black first-letter:text-foundation-blue first-letter:mr-3 first-letter:float-left first-letter:leading-[1]">
                      {{ t('service_home_care.intro.paragraph1') }}
                    </p>
                    <div class="p-10 md:p-14 bg-gradient-to-br from-foundation-blue to-blue-800 rounded-[50px] shadow-2xl shadow-foundation-blue/30 relative overflow-hidden group">
                      <div class="relative z-10">
                        <Icon name="rainbow" class="w-12 h-12 text-foundation-beige mb-2" />
                        <p class="text-white italic text-xl md:text-3xl leading-snug font-black">
                          {{ t('service_home_care.intro.highlight') }}
                        </p>
                        <p class="text-white/60 mt-6 text-sm font-bold tracking-widest uppercase">{{ t('service_home_care.intro.highlight_badge') }}</p>
                      </div>
                      <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-1000"></div>
                    </div>
                    <p class="pt-6">{{ t("service_home_care.intro.paragraph2") }}</p>
                  </div>
                </div>
                <!-- Image Placeholder -->
                <div class="rounded-[32px] overflow-hidden shadow-2xl border-8 border-white group relative">
                   <img v-if="isZh_TW" :src="homeCare1" class="w-full h-full object-contain transition-opacity duration-300" :class="homeCare1Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare1Loaded = true" />
                   <img v-else :src="homeCare1_cn" class="w-full h-full object-contain transition-opacity duration-300" :class="homeCare1_cnLoaded ? 'opacity-100' : 'opacity-0'" @load="homeCare1_cnLoaded = true" />
                </div>
              </div>

              <!-- Tab 2: Performance -->
              <div v-else-if="activeTab === 'performance'" key="performance" class="space-y-12 animate-fade-in">
                <!-- Section 1 -->
                <div class="grid grid-cols-1 gap-20 items-center">
                   <div class="space-y-8">
                     <span class="px-4 py-1.5 bg-foundation-orange/10 text-foundation-orange rounded-full text-[10px] font-black tracking-widest uppercase border border-foundation-orange/10">{{ t('service_home_care.performance.badge') }}</span>
                     <h3 class="text-4xl md:text-5xl font-black text-foundation-blue leading-tight">{{ t('service_home_care.performance.title_line1') }}<br><span class="text-foundation-lightblue">{{ t('service_home_care.performance.title_line2') }}</span></h3>
                     <p class="text-gray-500 font-medium text-lg italic leading-relaxed">{{ t('service_home_care.performance.description') }}</p>
                     
                     <div class="grid grid-cols-2 gap-4">
                        <div class="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                           <p class="text- foundation-blue font-black text-3xl mb-1">{{ t('service_home_care.performance.stat1_value') }}</p>
                           <p class="text-gray-400 text-xs font-bold">{{ t('service_home_care.performance.stat1_label') }}</p>
                        </div>
                        <div class="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                           <p class="text- foundation-blue text-3xl font-black mb-1">{{ t('service_home_care.performance.stat2_value') }}</p>
                           <p class="text-gray-400 text-xs font-bold">{{ t('service_home_care.performance.stat2_label') }}</p>
                        </div>
                     </div>
                   </div>
                   <div class="bg-white rounded-[50px] p-2 shadow-[0_40px_100px_rgba(0,0,0,0.08)]">
                     <div class="bg-foundation-blue rounded-[48px] p-12 md:p-16 text-white relative overflow-hidden h-full">
                       <div class="relative z-10">
                         <p class="text-foundation-beige font-black text-8xl mb-6 italic tracking-tighter drop-shadow-2xl">{{ t("service_home_care.performance.experience_value") }}</p>
                         <h4 class="text-2xl font-bold mb-6 tracking-wide leading-snug">{{ t("service_home_care.performance.experience_title") }}</h4>
                         <p class="text-white/60 leading-relaxed font-bold max-w-xs italic">{{ t("service_home_care.performance.experience_desc") }}</p>
                       </div>
                       <div class="absolute -right-20 -bottom-20 w-80 h-80 bg-white/5 rounded-full"></div>
                       <div class="absolute top-10 right-10 opacity-10">
                          <Icon name="checkOutline" class="w-40 h-40" />
                       </div>
                     </div>
                   </div>
                </div>

                <!-- Section 2: Video -->
                <div class="pt-12 border-t border-gray-100">
                  <div class="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 text-center md:text-left">
                    <div>
                      <h3 class="text-3xl md:text-4xl font-black text-foundation-blue mb-4">{{ t('service_home_care.performance.video_title') }}</h3>
                      <p class="text-gray-400 font-medium italic text-lg mt-6">{{ t('service_home_care.performance.video_subtitle') }}</p>
                    </div>
                  </div>
                  <div class="aspect-video bg-gray-900 rounded-md shadow-lg flex items-center justify-center relative group cursor-pointer border-[6px] border-foundation-lightblue">
                    <video controls="" controlslist="nodownload" width="100%">
                      <!-- <source src="../images/6/R5.mp4" type="video/mp4"> -->
                      {{ t('service_home_care.performance.video_placeholder') }}
                    </video>
                  </div>
                </div>
              </div>

              <!-- Tab 3: Advantage -->
              <div v-else-if="activeTab === 'advantage'" key="advantage" class="space-y-12 lg:space-y-24 animate-fade-in">
                <div class="text-center group max-w-5xl mx-auto">
                  <span class="inline-block px-4 py-1.5 bg-foundation-orange/10 text-foundation-orange rounded-full text-[10px] font-black uppercase tracking-widest mb-10 border border-foundation-orange/10">{{ t('service_home_care.advantage.badge') }}</span>
                  <h2 class="text-4xl md:text-6xl font-black text-foundation-blue mb-10 tracking-tighter leading-none">
                    {{ t('service_home_care.advantage.title_part1') }} <span class="text-transparent bg-clip-text bg-gradient-to-r from-foundation-lightblue to-foundation-blue drop-shadow-sm">{{ t('service_home_care.advantage.title_part2') }}</span>
                  </h2>
                  <p class="text-gray-400 text-xl font-medium max-w-2xl mx-auto italic mb-16">{{ t('service_home_care.advantage.subtitle') }}</p>
                  
                  <div class="relative rounded-[60px] overflow-hidden shadow-2xl aspect-[1177/987] border-8 border-white bg-gray-50">
                    <img v-if="isZh_TW" :src="homeCare3_1" class="w-full h-full object-contain transition-all duration-500"
                    :class="homeCare3_1Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_1Loaded = true" loading="lazy" alt="Advantage Comparison">
                    <img v-else :src="homeCare3_1_cn" class="w-full h-full object-contain transition-all duration-500"
                    :class="homeCare3_1_cnLoaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_1_cnLoaded = true" loading="lazy" alt="Advantage Comparison">
                  </div>
                </div>

                <div class="grid grid-cols-1 gap-12">
                  <!-- Feature Card 1 -->
                  <div class="group p-2 rounded-[56px] bg-gradient-to-br from-gray-50 to-white hover:shadow-2xl transition-all duration-700">
                    <div class="bg-white rounded-[50px] p-6 lg:p-12 h-full border border-gray-100 group-hover:border-foundation-blue/10 transition-colors">
                      <div class="w-20 h-20 bg-foundation-blue/5 rounded-3xl flex items-center justify-center mb-4 md:mb-10 group-hover:bg-foundation-blue transition-all duration-500">
                        <Icon name="building" class="w-10 h-10 text-foundation-blue group-hover:text-white" />
                      </div>
                      <h4 class="text-2xl md:text-3xl font-black text-foundation-blue mb-6">{{ t('service_home_care.advantage.feature1_title') }}</h4>
                      <p class="text-gray-500 leading-relaxed font-bold mb-10 text-lg italic tracking-tight">{{ t('service_home_care.advantage.feature1_desc') }}</p>
                      <div class="flex flex-wrap gap-4 justify-around transition-opacity">
                        <div class="h-24">
                          <img :src="homeCare3_2" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_2Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_2Loaded = true" loading="lazy" alt="Advantage Comparison">
                        </div>
                        <div class="h-24">
                          <img :src="homeCare3_3" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_3Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_3Loaded = true" loading="lazy" alt="Advantage Comparison">
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Feature Card 2 -->
                  <div class="group p-2 rounded-[56px] bg-gradient-to-br from-gray-50 to-white hover:shadow-2xl transition-all duration-700">
                    <div class="bg-white rounded-[50px] p-6 lg:p-12 h-full border border-gray-100 group-hover:border-foundation-blue/10 transition-colors">
                      <div class="w-20 h-20 bg-foundation-blue/5 rounded-3xl flex items-center justify-center mb-4 md:mb-10 group-hover:bg-foundation-blue transition-all duration-500">
                        <Icon name="verifiedUser" class="w-10 h-10 text-foundation-blue group-hover:text-white" />
                      </div>
                      <h4 class="text-2xl md:text-3xl font-black text-foundation-blue mb-6">{{ t('service_home_care.advantage.feature2_title') }}</h4>
                      <p class="text-gray-500 leading-relaxed font-bold mb-10 text-lg italic tracking-tight">{{ t('service_home_care.advantage.feature2_desc') }}</p>
                      <div class="flex flex-wrap gap-4 justify-around transition-opacity">
                        <div class="h-24">
                          <img :src="homeCare3_2" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_2Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_2Loaded = true" loading="lazy" alt="Advantage Comparison">
                        </div>
                        <div class="h-24">
                          <img :src="homeCare3_3" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_3Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_3Loaded = true" loading="lazy" alt="Advantage Comparison">
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Feature Card 3 -->
                  <div class="group p-2 rounded-[56px] bg-gradient-to-br from-gray-50 to-white hover:shadow-2xl transition-all duration-700">
                    <div class="bg-white rounded-[50px] p-6 lg:p-12 h-full border border-gray-100 group-hover:border-foundation-blue/10 transition-colors">
                      <div class="w-20 h-20 bg-foundation-blue/5 rounded-3xl flex items-center justify-center mb-4 md:mb-10 group-hover:bg-foundation-blue transition-all duration-500">
                        <Icon name="verifiedUser" class="w-10 h-10 text-foundation-blue group-hover:text-white" />
                      </div>
                      <h4 class="text-2xl md:text-3xl font-black text-foundation-blue mb-6">{{ t('service_home_care.advantage.feature3_title') }}</h4>
                      <p class="text-gray-500 leading-relaxed font-bold mb-10 text-lg italic tracking-tight">{{ t('service_home_care.advantage.feature3_desc') }}</p>
                      <div class="flex flex-wrap gap-4 justify-around transition-opacity">
                        <div class="h-24">
                          <img :src="homeCare3_5" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_5Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_5Loaded = true" loading="lazy" alt="Advantage Comparison">
                        </div>
                        <div class="h-24">
                          <img :src="homeCare3_6" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_6Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_6Loaded = true" loading="lazy" alt="Advantage Comparison">
                        </div>
                        <div class="h-24">
                          <img :src="homeCare3_7" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_7Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_7Loaded = true" loading="lazy" alt="Advantage Comparison">
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="bg-foundation-blue rounded-[64px] p-8 lg:p-12 relative overflow-hidden flex flex-col gap-[2rem] items-center">
                   <div class="relative z-10 grid grid-cols-[1fr_auto] items-center gap-[2rem]">
                    <div>
                     <span class="text-foundation-beige font-black text-sm tracking-[0.3em] uppercase">{{ t('service_home_care.advantage.excellence_badge') }}</span>
                     <h3 class="text-3xl font-black text-white leading-tight">{{ t('service_home_care.advantage.excellence_title') }}</h3>
                    </div>
                    <div class=" w-16 h-16 bg-foundation-lightblue rounded-3xl shadow-2xl animate-bounce-slow flex items-center justify-center">
                      <Icon name="tel" class="w-8 h-8 text-white" />
                    </div>
                    <p class="col-span-2 text-white/50 text-xl leading-relaxed font-medium italic">{{ t('service_home_care.advantage.excellence_desc') }}</p>
                   </div>
                   <div class="relative z-10 w-full group">
                    <div class="w-full h-full rounded-lg overflow-hidden mb-4">
                      <img :src="homeCare3_4" class="w-full h-full object-contain transition-all duration-500"
                          :class="homeCare3_4Loaded ? 'opacity-100' : 'opacity-0'" @load="homeCare3_4Loaded = true" loading="lazy" alt="Advantage Comparison">
                    </div>
                   </div>
                </div>
              </div>

              <!-- Tab 4: Survey -->
              <div v-else-if="activeTab === 'survey'" key="survey"><HomeCareSurvey /></div>
              </transition>

            </div>
        </div>
      </div>
    </main>

  </div>
</template>

<style scoped>
@keyframes bounce-horizontal {
  0%, 100% { transform: translateX(-10%); animation-timing-function: cubic-bezier(0.8,0,1,1); }
  50% { transform: translateX(0); animation-timing-function: cubic-bezier(0,0,0.2,1); }
}

@keyframes pulse-slow {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.6; }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.animate-bounce-horizontal {
  animation: bounce-horizontal 1s infinite;
}

.animate-pulse-slow {
  animation: pulse-slow 4s infinite;
}

.animate-bounce-slow {
  animation: float 3s ease-in-out infinite;
}

.font-inter {
  font-family: 'Inter', sans-serif;
}

.glass-nav {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Custom transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

.animate-fade-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Base resets & improvements */
input::placeholder {
  color: #CBD5E1;
  font-weight: 500;
}

select {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1.5rem center;
  background-size: 1.25rem;
}

.section-anchor {
  scroll-margin-top: 120px;
}
</style>
