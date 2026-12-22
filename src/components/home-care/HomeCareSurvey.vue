<script setup>
import { ref, reactive, nextTick, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/base/Icon.vue'
const { t, locale } = useI18n()
const isZh_TW = computed(() => locale.value === 'zh-TW')

// Survey Options
const foundedByOptions = computed(() => [
  t('service_home_care.survey.founded_by_hospital'),
  t('service_home_care.survey.founded_by_association'),
  t('service_home_care.survey.founded_by_consultant'),
  t('service_home_care.survey.other')
])

const adminLocationOptions = computed(() => [
  t('service_home_care.survey.admin_clinic'),
  t('service_home_care.survey.admin_hospital'),
  t('service_home_care.survey.admin_consultant'),
  t('service_home_care.survey.other')
])

const motivationOptions = computed(() => [
  t('service_home_care.survey.motivation_belief'),
  t('service_home_care.survey.motivation_relationship'),
  t('service_home_care.survey.motivation_health'),
  t('service_home_care.survey.motivation_policy'),
  t('service_home_care.survey.motivation_peer'),
  t('service_home_care.survey.motivation_patients'),
  t('service_home_care.survey.motivation_income')
])

const notJoiningReasonsOptions = computed(() => [
  t('service_home_care.survey.reason_ideology'),
  t('service_home_care.survey.reason_paperwork'),
  t('service_home_care.survey.reason_subsidy'),
  t('service_home_care.survey.reason_manpower'),
  t('service_home_care.survey.reason_time'),
  t('service_home_care.survey.reason_invitation'),
  t('service_home_care.survey.other')
])

const desiredServicesOptions = computed(() => [
  t('service_home_care.survey.service_hotline'),
  t('service_home_care.survey.service_notification'),
  t('service_home_care.survey.service_callout'),
  t('service_home_care.survey.service_guidance'),
  t('service_home_care.survey.service_management'),
  t('service_home_care.survey.service_app'),
  t('service_home_care.survey.service_quote')
])

const jobTitleOptions = computed(() => [
  t('service_home_care.survey.job_doctor'),
  t('service_home_care.survey.job_pharmacist'),
  t('service_home_care.survey.job_nurse'),
  t('service_home_care.survey.other')
])

const clinicTypeOptions = computed(() => [
  t('service_home_care.survey.clinic_family'),
  t('service_home_care.survey.clinic_internal'),
  t('service_home_care.survey.clinic_surgery'),
  t('service_home_care.survey.clinic_pediatrics'),
  t('service_home_care.survey.clinic_obstetrics'),
  t('service_home_care.survey.other')
])

const preferredTimeOptions = computed(() => [
  t('service_home_care.survey.time_morning'),
  t('service_home_care.survey.time_noon'),
  t('service_home_care.survey.time_afternoon'),
  t('service_home_care.survey.time_evening')
])

// Survey State
const surveyStep = ref(1) // 1: Filter, 2: Yes-Path, 3: No-Path, 4: Final Information, 5: Success
const surveyRef = ref(null)

const scrollToTop = async () => {
  await nextTick()
  if (surveyRef.value) {
    const yOffset = -120 
    const y = surveyRef.value.getBoundingClientRect().top + window.pageYOffset + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}
const surveyData = reactive({
  hasJoined: true, // 'true' or 'false'
  // Step 2 data
  groupName: '', // 醫療群名稱
  isRunning: true, // 醫療群(貴診所)是否仍在運作
  createReason: '由合作醫院輔導成立', // 貴醫療群當初是如何成立
  createReasonOther: '',
  location: '', // 醫療群實際負責行政業務之單位在何處
  locationOther: '',
  joinMotivation: [], // 參與家醫計畫的主要動機為何
  // Step 3 data
  notJoinReason: [], // 未加入原因
  notJoinReasonOther : "",
  // Step 4 data
  motivationBySupport: true, // 是否有意願加入家醫計畫？
  expectService: [], // 期待從第三方獲得哪些服務
  userInfo: {
    tel: '',
    mobile: '',
    name: '',
    jobTitle: '',
    email: '',
    clinicName: '',
    clinicType: [],
    city: "",
    dist: "",
    address: "",
    contactTime: [], 
  }
})

// Validation State
const validationErrors = reactive({
  groupName: false,
  createReason: false,
  location: false,
  joinMotivation: false,
  notJoinReason: false,
  expectService: false,
  clinicName: false,
  name: false,
  jobTitle: false,
  tel: false,
  mobile: false,
  email: false,
  clinicType: false,
  city: false,
  dist: false,
  address: false
})

const validateCurrentStep = () => {
  // Reset errors for current step scope (simplification: reset all relevant to step)
  // Actually, let's just reset specific fields based on step to avoid side effects
  
  let isValid = true

  if (surveyStep.value === 2) {
    validationErrors.groupName = !surveyData.groupName
    validationErrors.createReason = !surveyData.createReason
    validationErrors.location = !surveyData.location
    validationErrors.joinMotivation = surveyData.joinMotivation.length === 0

    if (validationErrors.groupName || validationErrors.createReason || validationErrors.location || validationErrors.joinMotivation) {
      isValid = false
    }
  } else if (surveyStep.value === 3) {
    validationErrors.notJoinReason = surveyData.notJoinReason.length === 0
    if (validationErrors.notJoinReason) {
      isValid = false
    }
  } else if (surveyStep.value === 4) {
    validationErrors.expectService = surveyData.expectService.length === 0
    validationErrors.clinicName = !surveyData.userInfo.clinicName
    validationErrors.name = !surveyData.userInfo.name
    validationErrors.jobTitle = !surveyData.userInfo.jobTitle
    validationErrors.tel = !surveyData.userInfo.tel
    validationErrors.mobile = !surveyData.userInfo.mobile
    validationErrors.email = !surveyData.userInfo.email
    validationErrors.clinicType = surveyData.userInfo.clinicType.length === 0
    validationErrors.city = !surveyData.userInfo.city
    validationErrors.dist = !surveyData.userInfo.dist
    validationErrors.address = !surveyData.userInfo.address
    
    if (validationErrors.clinicName || validationErrors.name || validationErrors.tel || validationErrors.clinicType || validationErrors.city || validationErrors.dist || validationErrors.address) {
      isValid = false
    }
  }

  if (!isValid) {
    nextTick(() => {
      const firstError = document.querySelector('.error-label')
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    })
  }

  return isValid
}

const goToNext = async () => {
  if (surveyStep.value === 1) {
    if (surveyData.hasJoined) surveyStep.value = 2
    else if (!surveyData.hasJoined) surveyStep.value = 3
  } else if (surveyStep.value === 2) {
    if (!validateCurrentStep()) return
    surveyStep.value = 4
  } else if (surveyStep.value === 3) {
    if (!validateCurrentStep()) return
    surveyStep.value = 4
  }
  await scrollToTop()
}

const goToPrev = async () => {
  if (surveyStep.value === 2 || surveyStep.value === 3) {
    surveyStep.value = 1
  } else if (surveyStep.value === 4) {
    surveyStep.value = surveyData.hasJoined ? 2 : 3
  }
  await scrollToTop()
}

const selectInitialPath = async (state) => {
  surveyData.hasJoined = state
  surveyStep.value = state ? 2 : 3
  await scrollToTop()
}

// Reset survey to initial state
const resetSurvey = async () => {
  // Reset all survey data to defaults
  surveyData.hasJoined = true
  surveyData.groupName = ''
  surveyData.isRunning = true
  surveyData.createReason = '由合作醫院輔導成立'
  surveyData.createReasonOther = ''
  surveyData.location = ''
  surveyData.locationOther = ''
  surveyData.joinMotivation = []
  surveyData.notJoinReason = []
  surveyData.notJoinReasonOther = ''
  surveyData.motivationBySupport = true
  surveyData.expectService = []
  surveyData.userInfo = {
    tel: '',
    mobile: '',
    name: '',
    jobTitle: '',
    email: '',
    clinicName: '',
    clinicType: [],
    city: "",
    dist: "",
    address: '',
    contactTime: []
  }
  
  // Go back to step 1
  surveyStep.value = 1
  await scrollToTop()
}

function tidyData() {
  let output = JSON.parse(JSON.stringify(surveyData))
  // 假設 hasJoined 為 true，則一定要刪除 表單 3 的屬性
  if (output.hasJoined) {
    delete output.notJoinReason
    delete output.notJoinReasonOther
    // 設定傳出格式
    if (output.createReason === t('service_home_care.survey.other')) {
      output.createReason = `${output.createReason}:${output.createReasonOther}`
    }
    delete output.createReasonOther
    if (output.location === t("service_home_care.survey.other")) {
      output.location = `${output.location}:${output.locationOther}`
    }
    delete output.locationOther
    if (output.joinMotivation?.length > 0) {
      output.joinMotivation = output.joinMotivation.join(",")
    }
  }
  // 假設 hasJoined 為 false，則一定要刪除 表單 2 的屬性
  if (!output.hasJoined) {
    delete output.groupName
    delete output.isRunning
    delete output.createReason
    delete output.createReasonOther
    delete output.location
    delete output.locationOther
    delete output.joinMotivation
    // 設定輸出格式
    if (output.notJoinReason?.length > 0) {
      if (output.notJoinReason.includes(t('service_home_care.survey.other'))) {
        let index = output.notJoinReason.indexOf(t('service_home_care.survey.other'))
        output.notJoinReason[index] = `${output.notJoinReason[index]}:${output.notJoinReasonOther}`
      }
      output.notJoinReason = output.notJoinReason.join(",")
    }
    delete output.notJoinReasonOther
  }
  if (output.expectService?.length > 0) {
    output.expectService = output.expectService.join(",")
  }
  if (output.userInfo.clinicType?.length > 0) {
    output.userInfo.clinicType = output.userInfo.clinicType.join(",")
  }
  if (output.userInfo.contactTime?.length > 0) {
    output.userInfo.contactTime = output.userInfo.contactTime.join(",")
  }
  return output
}
const isSubmitting = ref(false)

// Toast notification state
const toast = reactive({
  show: false,
  type: 'success', // 'success' or 'error'
  message: ''
})

const showToast = (type, message) => {
  toast.type = type
  toast.message = message
  toast.show = true
  
  // Auto hide after 5 seconds
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

const closeToast = () => {
  toast.show = false
}

// 產品階段才需要 VITE_API_URL
const MailLink = computed(()=> {
  const parts = []
  let questionIndex = 1

  // Step 1
  parts.push(`${questionIndex++}. ${t('service_home_care.survey.step1_question')} : ${surveyData.hasJoined ? t('service_home_care.survey.step1_yes') : t('service_home_care.survey.step1_no')}`)

  if (surveyData.hasJoined) {
    // Step 2
    parts.push(`${questionIndex++}. ${t('service_home_care.survey.group_name')} : ${surveyData.groupName}`)
    
    parts.push(`${questionIndex++}. ${t('service_home_care.survey.still_operating')} : ${surveyData.isRunning ? t('service_home_care.survey.yes') : t('service_home_care.survey.no')}`)

    let finalCreateReason = surveyData.createReason
    if (finalCreateReason === t('service_home_care.survey.other')) {
      finalCreateReason += ` : ${surveyData.createReasonOther}`
    }
    parts.push(`${questionIndex++}. ${t('service_home_care.survey.founded_how')} : ${finalCreateReason}`)

    let finalLocation = surveyData.location
    if (finalLocation === t('service_home_care.survey.other')) {
      finalLocation += ` : ${surveyData.locationOther}`
    }
    parts.push(`${questionIndex++}. ${t('service_home_care.survey.admin_location_label')} : ${finalLocation}`)

    parts.push(`${questionIndex++}. ${t('service_home_care.survey.motivation_label')} : ${surveyData.joinMotivation.join(', ')}`)

  } else {
    // Step 3
    let reasons = surveyData.notJoinReason.map(r => {
      if (r === t('service_home_care.survey.other')) {
        return `${r} : ${surveyData.notJoinReasonOther}`
      }
      return r
    })
    parts.push(`${questionIndex++}. ${t('service_home_care.survey.step3_title')} : ${reasons.join(', ')}`)
  }

  // Step 4
  parts.push(`${questionIndex++}. ${t('service_home_care.survey.step4_question')} : ${surveyData.motivationBySupport ? t('service_home_care.survey.step4_yes') : t('service_home_care.survey.step4_no')}`)

  const desiredServices = surveyData.expectService.join(', ')
  parts.push(`${questionIndex++}. ${t('service_home_care.survey.desired_services_label')} : ${desiredServices}`)

  // Contact Info
  parts.push('')
  parts.push(`${t('service_home_care.survey.contact_title')} :`)
  parts.push(`1. ${t('service_home_care.survey.clinic_name')} : ${surveyData.userInfo.clinicName}`)
  
  const jobTitle = surveyData.userInfo.jobTitle ? `(${surveyData.userInfo.jobTitle})` : ''
  parts.push(`2. ${t('service_home_care.survey.contact_person')} : ${surveyData.userInfo.name} ${jobTitle}`)
  
  // const contactMethods = []
  if (surveyData.userInfo.tel) parts.push(`3. ${t('service_home_care.survey.phone_placeholder')}: ${surveyData.userInfo.tel}`)
  if (surveyData.userInfo.mobile) parts.push(`4. ${t('service_home_care.survey.mobile_placeholder')}: ${surveyData.userInfo.mobile}`)
  if (surveyData.userInfo.email) parts.push(`5. ${t('service_home_care.survey.email_placeholder')}: ${surveyData.userInfo.email}`)
  // parts.push(`${t('service_home_care.survey.contact_method')} : ${contactMethods.join(', ')}`)

  parts.push(`6. ${t('service_home_care.survey.clinic_type_label')} : ${surveyData.userInfo.clinicType.join(', ')}`)
  parts.push(`7. ${t('service_home_care.survey.clinic_address')} : ${surveyData.userInfo.city}${surveyData.userInfo.dist}${surveyData.userInfo.address}`)
  parts.push(`8. ${t('service_home_care.survey.preferred_time')} : ${surveyData.userInfo.contactTime.join(', ')}`)

  const mail = {
    to: "services@lifecare.org.tw",
    subject: `${t("nav.service_home_care")}-${t('service_home_care.survey.title')}`,
    body: `
      ${t('service_home_care.survey.email_body_greeting')}

      ${t('service_home_care.survey.email_body_content_intro')}
      ${parts.join('\n')}

      ${t('service_home_care.survey.email_body_closing')}
    `
  }

  return `mailto:${mail.to}?subject=${mail.subject}&body=${encodeURIComponent(mail.body)}`
})
const submitSurvey = async () => {
  // step1 : 驗證 surveyStep = 4 欄位
  if (!validateCurrentStep()) return

  try {
    // step2 : 整理寄出資料 (MailLink)
    const mailtoLink = MailLink.value

    // step3 : 生成 <a :href="MailLink"></a>，寄出信件
    const link = document.createElement('a')
    link.href = mailtoLink
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // Navigate to success step (step 5)
    // surveyStep.value = 5
    // await scrollToTop()
    
  } catch(error) {
    console.error("submit data error", error)
    
    // Show error message
    // showToast('error', t('service_home_care.survey.error_submit_failed'))
  } finally {
    isSubmitting.value = false
  }
}

// api get city options
const cityOptions = ref([])
const cityOptionsLoading = ref(false)
const fetchCityOptions = async () => {
  cityOptionsLoading.value = true
  const country = isZh_TW.value ? "tw" : "cn"
  const API_URL = import.meta.env.PROD ? `${import.meta.env.VITE_API_URL}/api/zip/${country}/` : `/api/zip/${country}/`
  try {
    const response = await fetch(API_URL)
    const data = await response.json()
    if (data?.length > 0) {
      let list = data[0].Childs?.length > 0 ? data[0].Childs : []
      cityOptions.value = list.map((item)=> {
        return {
          value: item.Name,
          label: item.Name,
          code: item.Code
        }
      })
    }
  } catch(error) {
    console.log("get city options error")
  } finally {
    cityOptionsLoading.value = false
  }
}
onMounted(()=> {
  fetchCityOptions()
})

// api get dist options
const distOptions = ref([])
const distOptionsLoading = ref(false)
const fetchDistOptions = async (cityName) => {
  let code = cityOptions.value.find((item) => item.value === cityName)?.code
  if (code) {
    try {
      distOptionsLoading.value = true
      const country = isZh_TW.value ? "tw" : "cn"
      const API_URL = import.meta.env.PROD ? `${import.meta.env.VITE_API_URL}/api/zip/${country}/${code}` : `/api/zip/${country}/${code}`
      const response = await fetch(API_URL)
      const data = await response.json()
      if (data?.length > 0 && data[0].Childs?.length > 0) {
        distOptions.value = data[0].Childs.map((item)=> {
          return {
            value: item.Name,
            label: item.Name,
            code: item.Code,
            zip : item.Zip
          }
        })
      }
    } catch(error) {
      console.log('get dist options error')
    } finally {
      distOptionsLoading.value = false
    }
  }
}
watch(()=> surveyData.userInfo.city, (data)=> {
  fetchDistOptions(data)
})
</script>

<template>
  <div data-testid="home-care-survey">
              <div class="space-y-12 animate-fade-in">
                <div class="max-w-3xl">
                  <h2 class="text-3xl md:text-5xl font-black text-foundation-blue mb-4">{{ t('service_home_care.survey.title') }}</h2>
                  <p class="text-gray-500 font-bold leading-relaxed">{{ t('service_home_care.survey.subtitle') }}</p>
                </div>

                <!-- Form Card -->
                <div ref="surveyRef" class="bg-gray-50 rounded-lg py-8 px-6 md:p-16 border border-gray-100 relative">
                  <!-- Progress Bar -->
                  <div class="absolute top-0 left-0 w-full h-3 bg-gray-100/50 overflow-hidden rounded-t-lg">
                    <div 
                      class="h-full bg-gradient-to-r from-foundation-lightblue to-foundation-blue transition-all duration-700 ease-out relative shadow-[0_0_20px_rgba(30,64,175,0.3)]" 
                      :style="{ width: surveyStep === 1 ? '33.33%' : (surveyStep < 4 ? '66.66%' : '100%') }"
                    >
                      <!-- Shining Effect -->
                      <div class="absolute top-0 right-0 w-20 h-full bg-white/20 blur-md -skew-x-12 translate-x-10 animate-pulse"></div>
                    </div>
                    
                    <!-- Step Markers -->
                    <div class="absolute top-0 left-0 w-full h-full flex justify-between px-[33.33%] pointer-events-none">
                      <div class="w-1 h-full bg-white/30"></div>
                      <div class="w-1 h-full bg-white/30"></div>
                    </div>
                  </div>

                  <!-- Step 1 -->
                  <div v-if="surveyStep === 1" class="transition-all">
                    <h3 class="text-xl font-black text-foundation-blue mb-10">1. {{ t('service_home_care.survey.step1_question') }}</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <button @click="selectInitialPath(true)" class="p-4 lg:p-8 rounded-3xl bg-white border-4 border-transparent hover:border-foundation-blue/20 hover:bg-foundation-blue text-left group transition-all">
                          <p class="text-xl font-black text-foundation-blue group-hover:text-white mb-2">{{ t('service_home_care.survey.step1_yes') }}</p>
                          <p class="text-gray-400 font-bold group-hover:text-white/60">{{ t('service_home_care.survey.step1_yes_desc') }}</p>
                       </button>
                       <button @click="selectInitialPath(false)" class="p-4 lg:p-8 rounded-3xl bg-white border-4 border-transparent hover:border-foundation-blue/20 hover:bg-foundation-blue text-left group transition-all">
                          <p class="text-xl font-black text-foundation-blue group-hover:text-white mb-2">{{ t('service_home_care.survey.step1_no') }}</p>
                          <p class="text-gray-400 font-bold group-hover:text-white/60">{{ t('service_home_care.survey.step1_no_desc') }}</p>
                       </button>
                    </div>
                  </div>

                  <!-- Step 2: Joined Path -->
                  <div v-else-if="surveyStep === 2" class="space-y-12 animate-fade-in">
                    <div class="space-y-5 max-w-2xl mx-auto">
                      <p class="text-xl font-black text-foundation-blue flex items-center mb-10">
                        <span class="shrink-0 w-10 h-10 rounded-full bg-foundation-blue text-white flex items-center justify-center text-sm mr-4 shadow-lg shadow-foundation-blue/20">2</span>
                        {{ t('service_home_care.survey.step2_title') }}
                      </p>
                      
                      <div class="space-y-6">
                        <div class="space-y-3">
                           <label class="block text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.groupName ? 'error-label' : ''">{{ t('service_home_care.survey.group_name') }}</label>
                           <input v-model="surveyData.groupName" type="text" 
                             class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:ring-4 focus:ring-foundation-blue/5 transition-all shadow-sm"
                             :class="validationErrors.groupName ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'"
                             :placeholder="t('service_home_care.survey.group_name_placeholder')">
                           <span v-if="validationErrors.groupName" class="text-red-500 text-xs font-bold ml-1">{{ t('service_home_care.survey.required_field') }}</span>
                        </div>
                        
                        <div class="space-y-3">
                           <label class="block text-sm font-black text-gray-400 uppercase tracking-widest ml-1">{{ t('service_home_care.survey.still_operating') }}</label>
                           <div class="flex space-x-4">
                              <button v-for="opt in [{l: t('service_home_care.survey.yes'), v:true}, {l: t('service_home_care.survey.no'), v:false}]" :key="opt.l" @click="surveyData.isRunning = opt.v" :class="['flex-1 py-3 rounded-2xl font-black transition-all border-2', surveyData.isRunning === opt.v ? 'bg-foundation-blue text-white border-foundation-blue shadow-lg shadow-foundation-blue/20' : 'bg-white text-gray-500 border-gray-100 hover:border-foundation-blue/30']">{{ opt.l }}</button>
                           </div>
                        </div>

                        <div class="space-y-4">
                           <label class="block text-sm font-black text-gray-400 uppercase tracking-widest ml-1">{{ t('service_home_care.survey.founded_how') }}</label>
                           <div class="space-y-3">
                             <label v-for="opt in foundedByOptions" :key="opt" 
                               class="flex flex-wrap items-center p-3 lg:p-5 rounded-2xl bg-white border cursor-pointer hover:border-foundation-blue/30 transition-all group"
                               :class="validationErrors.createReason ? '!border-red-500' : 'border-gray-100'">
                                <div class="shrink-0 w-5 h-5 rounded-full border-2 border-gray-200 flex items-center justify-center mr-4 group-hover:border-foundation-blue">
                                   <div v-if="surveyData.createReason === opt" class="w-2.5 h-2.5 bg-foundation-blue rounded-full"></div>
                                </div>
                                <input type="radio" v-model="surveyData.createReason" :value="opt" class="hidden">
                                <span class="shrink-0 text-sm font-bold text-gray-700">{{ opt }}</span>
                                <input v-if="opt === t('service_home_care.survey.other') && surveyData.createReason === t('service_home_care.survey.other')" v-model="surveyData.createReasonOther" type="text" class="ml-4 border-b-2 border-foundation-blue outline-none text-sm w-full max-w-[200px] bg-transparent" :placeholder="t('service_home_care.survey.please_specify')">
                             </label>
                           </div>
                           <span v-if="validationErrors.createReason" class="text-red-500 text-xs font-bold ml-1 block">{{ t('service_home_care.survey.required_field') }}</span>
                        </div>

                        <div class="space-y-4">
                           <label class="block text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.location ? 'error-label' : ''">{{ t('service_home_care.survey.admin_location_label') }}</label>
                           <div class="space-y-3">
                             <label v-for="opt in adminLocationOptions" :key="opt" 
                               class="flex flex-wrap items-center p-3 lg:p-5 rounded-2xl bg-white border cursor-pointer hover:border-foundation-blue/30 transition-all group"
                               :class="validationErrors.location ? '!border-red-500' : 'border-gray-100'">
                                <div class="shrink-0 w-5 h-5 rounded-full border-2 border-gray-200 flex items-center justify-center mr-4 group-hover:border-foundation-blue">
                                   <div v-if="surveyData.location === opt" class="w-2.5 h-2.5 bg-foundation-blue rounded-full"></div>
                                </div>
                                <input type="radio" v-model="surveyData.location" :value="opt" class="hidden">
                                <span class="shrink-0 text-sm font-bold text-gray-700">{{ opt }}</span>
                                <input v-if="opt === t('service_home_care.survey.other') && surveyData.location === t('service_home_care.survey.other')" v-model="surveyData.locationOther" type="text" class="ml-4 border-b-2 border-foundation-blue outline-none text-sm w-full max-w-[200px] bg-transparent" :placeholder="t('service_home_care.survey.please_specify')">
                             </label>
                           </div>
                           <span v-if="validationErrors.location" class="text-red-500 text-xs font-bold ml-1 block">{{ t('service_home_care.survey.required_field') }}</span>
                        </div>

                        <div class="space-y-4">
                           <label class="block text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.joinMotivation ? 'error-label' : ''">{{ t('service_home_care.survey.motivation_label') }}</label>
                           <div class="flex flex-wrap gap-2">
                             <label v-for="opt in motivationOptions" :key="opt" 
                               class="flex items-center px-5 py-3 rounded-full border-2 cursor-pointer transition-all font-black text-xs" 
                               :class="[
                                  surveyData.joinMotivation.includes(opt) ? 'bg-foundation-blue text-white border-foundation-blue' : 'bg-white text-gray-400 border-gray-100 hover:border-foundation-blue/30',
                                  validationErrors.joinMotivation ? '!border-red-500' : ''
                               ]">
                                <input type="checkbox" v-model="surveyData.joinMotivation" :value="opt" :disabled="surveyData.joinMotivation.length >= 3 && !surveyData.joinMotivation.includes(opt)" class="hidden">
                                <span>{{ opt }}</span>
                             </label>
                           </div>
                           <span v-if="validationErrors.joinMotivation" class="text-red-500 text-xs font-bold ml-1 block">{{ t('service_home_care.survey.required_field') }}</span>
                        </div>
                      </div>
                    </div>

                    <div class="flex justify-between items-center pt-10 border-t border-gray-200 mt-6 lg:mt-12">
                      <button @click="goToPrev" class="text-gray-400 font-black hover:text-gray-600 transition-colors flex items-center">
                        <Icon name="arrowForward" class="w-4 h-4 mr-2 rotate-180" />
                        {{ t('service_home_care.survey.prev_step') }}
                      </button>
                      <button @click="goToNext" class="px-6 lg:px-14 py-3 lg:py-5 bg-foundation-blue text-white rounded-2xl font-black shadow-xl hover:-translate-y-1 active:scale-95 transition-all">{{ t('service_home_care.survey.next_step') }}</button>
                    </div>
                  </div>

                  <!-- Step 3: Not Joined Path -->
                  <div v-else-if="surveyStep === 3" class="space-y-12 animate-fade-in">
                    <div class="space-y-10 max-w-2xl mx-auto">
                      <p class="text-xl font-black text-foundation-blue flex items-center mb-10">
                        <span class="shrink-0 w-10 h-10 rounded-full bg-foundation-blue text-white flex items-center justify-center text-sm mr-4 shadow-lg shadow-foundation-blue/20">2</span>
                        {{ t('service_home_care.survey.step3_title') }}
                      </p>
                      <div class="space-y-4">
                         <label class="block text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.notJoinReason ? 'error-label' : ''">{{ t('service_home_care.survey.step3_subtitle') }}</label>
                         <div class="space-y-3">
                           <label v-for="opt in notJoiningReasonsOptions" :key="opt" 
                             class="flex items-center flex-wrap p-3 lg:p-5 rounded-2xl border-2 cursor-pointer transition-all group" 
                             :class="[
                                surveyData.notJoinReason.includes(opt) ? 'bg-foundation-lightblue/30 border-foundation-blue' : 'bg-white border-gray-100 hover:border-foundation-blue/30',
                                validationErrors.notJoinReason ? '!border-red-500' : ''
                             ]">
                              <div class="w-5 h-5 rounded-md border-2 mr-4 flex items-center justify-center transition-colors" :class="surveyData.notJoinReason.includes(opt) ? 'bg-foundation-blue border-foundation-blue' : 'border-gray-200 group-hover:border-foundation-blue'">
                                 <Icon v-if="surveyData.notJoinReason.includes(opt)" name="check" class="w-3.5 h-3.5 text-white" />
                              </div>
                              <input type="checkbox" v-model="surveyData.notJoinReason" :value="opt" :disabled="surveyData.notJoinReason.length >= 3 && !surveyData.notJoinReason.includes(opt)" class="hidden">
                              <span class="font-bold text-gray-700 text-sm">{{ opt }}</span>
                              <input v-if="opt === t('service_home_care.survey.other') && surveyData.notJoinReason.includes(t('service_home_care.survey.other'))" v-model="surveyData.notJoinReasonOther" type="text" class="ml-4 border-b-2 border-foundation-blue outline-none text-sm w-full max-w-[200px] bg-transparent" :placeholder="t('service_home_care.survey.please_specify_reason')">
                           </label>
                         </div>
                         <span v-if="validationErrors.notJoinReason" class="text-red-500 text-xs font-bold ml-1 block">{{ t('service_home_care.survey.required_field') }}</span>
                      </div>
                    </div>
                    <div class="flex justify-between items-center pt-10 border-t border-gray-200 mt-6 lg:mt-12">
                      <button @click="goToPrev" class="text-gray-400 font-black hover:text-gray-600 flex items-center">
                        <Icon name="arrowForward" class="w-4 h-4 mr-2 rotate-180" />
                        {{ t('service_home_care.survey.prev_step') }}
                      </button>
                      <button @click="goToNext" class="px-6 lg:px-14 py-3 lg:py-5 bg-foundation-blue text-white rounded-2xl font-black shadow-xl hover:-translate-y-1 active:scale-95 transition-all">{{ t('service_home_care.survey.next_step') }}</button>
                    </div>
                  </div>

                  <!-- Step 4: Final Information -->
                  <div v-else-if="surveyStep === 4" class="space-y-12 animate-fade-in max-w-3xl mx-auto">
                    <div class="bg-gradient-to-br from-foundation-blue to-blue-900 p-6 lg:p-8 rounded-xl text-white relative overflow-hidden shadow-2xl">
                      <div class="relative z-10">
                        <p class="text-xl font-black mb-8 italic leading-snug">{{ t('service_home_care.survey.step4_question') }}</p>
                        <div class="flex flex-wrap gap-4">
                          <button @click="surveyData.motivationBySupport = true" :class="['px-3 lg:px-4 py-2 lg:py-3 rounded-xl font-black transition-all text-lg shadow-lg', surveyData.motivationBySupport ? 'bg-white text-foundation-blue scale-105' : 'bg-white/10 hover:bg-white/20']">{{ t('service_home_care.survey.step4_yes') }}</button>
                          <button @click="surveyData.motivationBySupport = false" :class="['px-3 lg:px-4 py-2 lg:py-3 rounded-xl font-black transition-all text-lg shadow-lg', !surveyData.motivationBySupport ? 'bg-white text-foundation-blue scale-105' : 'bg-white/10 hover:bg-white/20']">{{ t('service_home_care.survey.step4_no') }}</button>
                        </div>
                      </div>
                      <div class="absolute -right-20 -top-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
                    </div>

                    <div class="space-y-5">
                       <h4 class="text-foundation-blue font-black uppercase tracking-widest flex items-center self-start p-2" :class="validationErrors.expectService ? 'error-label' : ''">
                         {{ t('service_home_care.survey.desired_services_label') }} ?
                       </h4>
                       <div class="space-y-3">
                          <label v-for="svc in desiredServicesOptions" :key="svc" class="flex items-center flex-wrap p-3 lg:p-5 rounded-3xl bg-white border-2 cursor-pointer hover:shadow-xl hover:border-foundation-blue/30 transition-all group"
                          :class="validationErrors.expectService ? '!border-red-500' : 'border-gray-100'"
                          >
                             <div class="shrink-0 w-6 h-6 rounded-lg border-2 mr-4 flex items-center justify-center transition-colors shadow-sm" :class="surveyData.expectService.includes(svc) ? 'bg-foundation-blue border-foundation-blue' : 'border-gray-200 group-hover:border-foundation-blue'">
                                <Icon v-if="surveyData.expectService.includes(svc)" name="check" class="w-4 h-4 text-white" />
                             </div>
                             <input type="checkbox" v-model="surveyData.expectService" :value="svc" class="hidden">
                             <span class="text-sm font-black text-gray-700">{{ svc }}</span>
                          </label>
                       </div>
                       <span v-if="validationErrors.expectService" class="text-red-500 text-xs font-bold ml-1 block">{{ t('service_home_care.survey.required_field') }}</span>
                    </div>

                    <div class="space-y-5 pt-8 border-t border-gray-100">
                       <div class="space-y-2">
                         <h4 class="text-foundation-blue font-black uppercase tracking-widest ml-1">{{ t('service_home_care.survey.contact_title') }}</h4>
                         <p class="text-gray-400 text-sm">{{ t('service_home_care.survey.contact_subtitle') }}</p>
                       </div>
                       
                       <div class="space-y-6">
                          <!-- Single Column Start -->
                          <div class="space-y-3">
                            <label class="text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.clinicName ? 'error-label' : ''">{{ t('service_home_care.survey.clinic_name') }}</label>
                            <input v-model="surveyData.userInfo.clinicName" type="text" 
                              class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:shadow-xl focus:ring-4 focus:ring-foundation-blue/5 transition-all shadow-sm"
                              :class="validationErrors.clinicName ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'" />
                            <span v-if="validationErrors.clinicName" class="text-red-500 text-xs font-bold ml-1">{{ t('service_home_care.survey.required_field') }}</span>
                          </div>

                          <div class="space-y-3">
                            <label class="text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.name || validationErrors.jobTitle ? 'error-label' : ''">{{ t('service_home_care.survey.contact_person') }}</label>
                            <div class="flex flex-col sm:flex-row gap-4">
                              <div class="flex-[2] space-y-1">
                                <input v-model="surveyData.userInfo.name" :placeholder="t('service_home_care.survey.name_placeholder')" 
                                  class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:shadow-xl transition-all shadow-sm"
                                  :class="validationErrors.name ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'" />
                                <span v-if="validationErrors.name" class="text-red-500 text-xs font-bold ml-1">{{ t('service_home_care.survey.required_field') }}</span>
                              </div>
                              <div class="flex-1 space-y-1">
                                <select v-model="surveyData.userInfo.jobTitle" class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none text-gray-500 font-black text-sm shadow-sm"
                                :class="validationErrors.jobTitle ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'">
                                  <option value="" disabled>{{ t('service_home_care.survey.select_job_title') }}</option>
                                  <option v-for="title in jobTitleOptions" :key="title" :value="title">{{ title }}</option>
                                </select>
                                <span v-if="validationErrors.jobTitle" class="text-red-500 text-xs font-bold ml-1">{{ t('service_home_care.survey.required_field') }}</span>
                              </div>
                            </div>
                          </div>

                          <div class="space-y-3">
                            <label class="text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.tel || validationErrors.email ? 'error-label' : ''">{{ t('service_home_care.survey.contact_method') }}</label>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div class="space-y-1">
                                <input v-model="surveyData.userInfo.tel" :placeholder="t('service_home_care.survey.phone_placeholder')" 
                                  class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:shadow-xl transition-all shadow-sm"
                                  :class="validationErrors.tel ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'" />
                                <span v-if="validationErrors.tel" class="text-red-500 text-xs font-bold ml-1">{{ t('service_home_care.survey.required_field') }}</span>
                              </div>
                              <div class="space-y-1">
                                <input v-model="surveyData.userInfo.mobile" :placeholder="t('service_home_care.survey.mobile_placeholder')" class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:shadow-xl transition-all shadow-sm"
                                  :class="validationErrors.mobile ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'">
                                <span v-if="validationErrors.mobile" class="text-red-500 text-xs font-bold ml-1">{{ t('service_home_care.survey.required_field') }}</span>
                              </div>
                            </div>
                            <div class="space-y-1">
                              <input v-model="surveyData.userInfo.email" :placeholder="t('service_home_care.survey.email_placeholder')" class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:shadow-xl transition-all shadow-sm"
                                  :class="validationErrors.email ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'">
                              <span v-if="validationErrors.email" class="text-red-500 text-xs font-bold ml-1">{{ t('service_home_care.survey.required_field') }}</span>
                            </div>
                          </div>

                          <div class="space-y-4">
                             <label class="text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.clinicType ? 'error-label' : ''">{{ t('service_home_care.survey.clinic_type_label') }}</label>
                             <div class="flex flex-wrap gap-2">
                               <label v-for="type in clinicTypeOptions" :key="type" 
                                 class="flex items-center px-4 py-2 rounded-full border-2 cursor-pointer transition-all text-sm font-black" 
                                 :class="[
                                    surveyData.userInfo.clinicType.includes(type) ? 'bg-foundation-blue text-white border-foundation-blue' : 'bg-white text-gray-400 border-gray-100 hover:border-foundation-blue/30',
                                    validationErrors.clinicType ? '!border-red-500' : ''
                                 ]">
                                 <input type="checkbox" v-model="surveyData.userInfo.clinicType" :value="type" class="hidden">
                                 <span>{{ type }}</span>
                               </label>
                             </div>
                             <span v-if="validationErrors.clinicType" class="text-red-500 text-xs font-bold ml-1 block">{{ t('service_home_care.survey.required_field') }}</span>
                          </div>

                          <div class="space-y-3">
                             <label class="text-sm font-black text-gray-400 uppercase tracking-widest ml-1" :class="validationErrors.city || validationErrors.district || validationErrors.address ? 'error-label' : ''">{{ t('service_home_care.survey.clinic_address') }}</label>
                             <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                               <div class="space-y-1">
                                 <select v-model="surveyData.userInfo.city" class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:border-foundation-blue text-sm font-black shadow-sm"
                                  :class="validationErrors.city ? '!border-red-500' : 'border-gray-100'">
                                    <option value="" disabled>{{ t('service_home_care.survey.select_city') }}</option>
                                   <option v-for="city in cityOptions" :key="city.value" :value="city.value">{{ city.label }}</option>
                                 </select>
                               </div>
                               <div class="space-y-1">
                                 <select v-model="surveyData.userInfo.dist" class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:border-foundation-blue text-sm font-black shadow-sm"
                                  :class="validationErrors.dist ? '!border-red-500' : 'border-gray-100'">
                                   <option value="" disabled>{{ t('service_home_care.survey.select_district') }}</option>
                                   <option v-for="dist in distOptions" :key="dist.value" :value="dist.value">{{ dist.label }}</option>
                                 </select>
                               </div>
                               <div class="sm:col-span-2 space-y-1">
                                 <input v-model="surveyData.userInfo.address" :placeholder="t('service_home_care.survey.address_detail')" 
                                  class="w-full bg-white rounded-2xl text-sm lg:text-base px-4 py-3 border outline-none focus:shadow-xl transition-all shadow-sm"
                                  :class="validationErrors.address ? '!border-red-500' : 'border-gray-100 focus:border-foundation-blue'" />
                                 <span v-if="validationErrors.city || validationErrors.dist || validationErrors.address" class="text-red-500 text-xs font-bold ml-1 block">{{ t('service_home_care.survey.required_field') }}</span>
                               </div>
                             </div>
                          </div>

                          <div class="space-y-3">
                            <label class="text-[12px] font-black text-gray-400 uppercase tracking-widest ml-1">{{ t('service_home_care.survey.preferred_time') }}</label>
                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                               <label v-for="time in preferredTimeOptions" :key="time" class="flex gap-2 items-center justify-center py-3 px-4 rounded-2xl border-2 cursor-pointer transition-all" :class="surveyData.userInfo.contactTime.includes(time) ? 'bg-foundation-blue/5 border-foundation-blue text-foundation-blue' : 'bg-white border-gray-100 text-gray-400 hover:border-foundation-blue/20'">
                                 <input type="checkbox" v-model="surveyData.userInfo.contactTime" :value="time" class="accent-foundation-blue">
                                 <span class="text-xs font-bold">{{ time }}</span>
                               </label>
                            </div>
                          </div>
                          <!-- Single Column End -->
                       </div>
                       
                       <div class="pt-16 flex flex-col items-center justify-center">
                          <button @click="submitSurvey" class="px-6 py-4 rounded-[36px] bg-foundation-blue text-white font-black lg:text-2xl shadow-2xl hover:-translate-y-2 active:scale-95 transition-all flex items-center justify-center space-x-6 disabled:opacity-50 disabled:cursor-not-allowed" :disabled="isSubmitting">
                            <span >{{ t('service_home_care.survey.submit_button') }}</span>
                            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                              <Icon name="arrowForward" class="w-6 h-6 animate-bounce-horizontal" />
                            </div>
                          </button>
                          <!-- <a
                            :href="MailLink"
                            class="px-6 py-4 rounded-[36px] bg-foundation-blue text-white font-black lg:text-2xl shadow-2xl hover:-translate-y-2 active:scale-95 transition-all flex items-center justify-center space-x-6 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <span >{{ t('service_home_care.survey.submit_button') }}</span>
                            <div class="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                              <Icon name="arrowForward" class="w-6 h-6 animate-bounce-horizontal" />
                            </div>
                          </a> -->
                          <p class="text-center text-gray-400 text-xs mt-8 font-medium italic">{{ t('service_home_care.survey.submit_note') }}</p>
                       </div>
                    </div>

                    <div class="flex justify-center mt-12">
                      <button @click="goToPrev" class="text-gray-400 font-bold hover:text-gray-600 flex items-center text-sm transition-colors border-b border-transparent hover:border-gray-200 pb-1">
                        <Icon name="arrowForward" class="w-5 h-5 mr-3 rotate-180" />
                        {{ t('service_home_care.survey.back_to_modify') }}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Step 5: Success Page -->
              <transition name="fade-slide" mode="out-in">
                <div v-if="surveyStep === 5" key="step-5" class="space-y-8">
                  <div class="bg-white rounded-[40px] p-12 md:p-20 shadow-premium border border-gray-100 text-center">
                    <div class="max-w-2xl mx-auto space-y-8">
                      <!-- Success Icon -->
                      <div class="flex justify-center">
                        <div class="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 animate-bounce">
                          <svg class="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>

                      <!-- Success Message -->
                      <div class="space-y-4">
                        <h2 class="text-3xl md:text-5xl font-black text-foundation-blue italic tracking-tight">
                          {{ t('service_home_care.survey.success_title') }}
                        </h2>
                        <p class="text-lg md:text-xl text-gray-500 font-medium leading-relaxed italic">
                          {{ t('service_home_care.survey.success_message') }}
                        </p>
                      </div>

                      <!-- Decorative Line -->
                      <div class="flex items-center justify-center space-x-4 py-8">
                        <div class="w-20 h-1 bg-gradient-to-r from-transparent via-foundation-blue to-transparent rounded-full"></div>
                        <div class="w-3 h-3 bg-foundation-blue rounded-full"></div>
                        <div class="w-20 h-1 bg-gradient-to-r from-transparent via-foundation-blue to-transparent rounded-full"></div>
                      </div>

                      <!-- Additional Info -->
                      <div class="bg-foundation-blue/5 rounded-3xl p-8 border border-foundation-blue/10">
                        <p class="text-foundation-blue font-bold text-base leading-relaxed">
                          {{ t('service_home_care.survey.success_team_message') }}
                        </p>
                      </div>

                      <!-- Reset Button -->
                      <div class="pt-8">
                        <button 
                          @click="resetSurvey" 
                          class="px-10 py-4 rounded-3xl bg-white border-2 border-foundation-blue text-foundation-blue font-black text-lg hover:bg-foundation-blue hover:text-white transition-all shadow-lg hover:shadow-2xl hover:-translate-y-1 active:scale-95"
                        >
                          {{ t('service_home_care.survey.success_reset_button') }}
                        </button>
                      </div>

                      <!-- Contact Info -->
                      <div class="pt-8 border-t border-gray-100">
                        <p class="text-sm text-gray-400 font-medium">
                          {{ t('service_home_care.survey.success_contact_prompt') }}
                        </p>
                        <a href="tel:0809088999" class="text-foundation-blue font-black text-lg hover:text-foundation-lightblue transition-colors inline-block mt-2">
                          0809-088-999
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </transition>
    <!-- Toast Notification -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-2 opacity-0"
    >
      <div
        v-if="toast.show"
        class="fixed top-24 right-4 md:right-8 z-[200] max-w-md"
      >
        <div
          :class="[
            'rounded-2xl shadow-2xl border p-6 backdrop-blur-xl',
            toast.type === 'success' 
              ? 'bg-green-50/95 border-green-200 text-green-800' 
              : 'bg-red-50/95 border-red-200 text-red-800'
          ]"
        >
          <div class="flex items-start space-x-4">
            <!-- Icon -->
            <div
              :class="[
                'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center',
                toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
              ]"
            >
              <svg
                v-if="toast.type === 'success'"
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <svg
                v-else
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>

            <!-- Message -->
            <div class="flex-1 pt-1">
              <p class="font-bold text-base leading-relaxed">
                {{ toast.message }}
              </p>
            </div>

            <!-- Close Button -->
            <button
              @click="closeToast"
              :class="[
                'flex-shrink-0 p-1 rounded-lg transition-colors',
                toast.type === 'success' 
                  ? 'hover:bg-green-200/50 text-green-600' 
                  : 'hover:bg-red-200/50 text-red-600'
              ]"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Transition>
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
