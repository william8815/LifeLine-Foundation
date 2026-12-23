<script setup>
import { ref, reactive, nextTick, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
const { t, tm, rt, locale } = useI18n()
// v4 版面用：左側步驟軌（surveyStep 2／3 同屬第 2 步；第 4 步含加盟意願與聯絡方式兩段）
const rail = computed(() => tm('service_home_care.v4.rail').map((r) => rt(r)))
const railState = (i) => {
  const now = { 1: [0], 2: [1], 3: [1], 4: [2, 3], 5: [] }[surveyStep.value]
  if (now.includes(i)) return 'current'
  return surveyStep.value === 5 || i < now[0] ? 'done' : 'todo'
}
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
  <div ref="surveyRef" data-testid="home-care-survey" class="grid grid-cols-[28px_minmax(0,1fr)_16px] md:grid-cols-[5%_minmax(0,1fr)_5%] lg:grid-cols-[5%_13.3334%_76.6667%_5%]">
    <!-- 左側：步驟軌 -->
    <div class="v4-paper col-[2/3] flex flex-col gap-4 pt-10 lg:px-6 lg:pt-12">
      <span class="v4-mono text-xs md:text-[13px]">D / {{ t('service_home_care.v4.idx_d') }}</span>
      <ol class="m-0 grid list-none grid-cols-4 border-t border-foundation-blue p-0 lg:grid-cols-1">
        <li v-for="(r, i) in rail" :key="i" class="flex items-start gap-2.5 border-b border-foundation-gray py-3 text-[13px] leading-[1.5] md:text-sm" :aria-current="railState(i) === 'current' ? 'step' : undefined">
          <span aria-hidden="true" class="mt-1 h-2.5 w-2.5 flex-none border border-foundation-blue" :class="railState(i) === 'todo' ? 'bg-paper' : 'bg-foundation-blue'" />
          <span>
            <span class="v4-mono block text-[11px]">STEP 0{{ i + 1 }}</span>
            <b :class="railState(i) === 'current' ? 'bg-foundation-beige' : ''">{{ r }}</b>
          </span>
        </li>
      </ol>
      <p class="m-0 hidden text-[13px] leading-[1.8] lg:block">{{ t('service_home_care.v4.rail_note') }}{{ t('service_home_care.survey.submit_note') }}</p>
    </div>

    <div class="v4-paper col-[2/3] pb-16 pt-8 lg:col-[3/4] lg:px-6 lg:pb-[72px] lg:pt-12">
      <!-- Step 1 -->
      <div v-if="surveyStep === 1" class="flex flex-col gap-8">
        <span class="v4-mono text-[13px]">Q 01 / 04</span>
        <h2 class="m-0 font-serif text-[30px] font-black leading-[1.3] md:text-[40px] lg:text-[52px]">{{ t('service_home_care.survey.step1_question') }}</h2>
        <div class="flex flex-col md:flex-row">
          <button v-for="(opt, i) in [true, false]" :key="i" type="button" class="hc-yn" :class="i === 1 ? '-mt-px md:-ml-px md:mt-0' : ''" @click="selectInitialPath(opt)">
            <span class="v4-mono text-[13px]">{{ i === 0 ? 'A' : 'B' }}</span>
            <span class="font-serif text-[48px] font-black leading-none md:text-[64px]">{{ opt ? t('service_home_care.survey.step1_yes') : t('service_home_care.survey.step1_no') }}</span>
            <span class="text-[15px]">{{ opt ? t('service_home_care.survey.step1_yes_desc') : t('service_home_care.survey.step1_no_desc') }} →</span>
          </button>
        </div>
      </div>

      <!-- Step 2：已加入 -->
      <div v-else-if="surveyStep === 2" class="flex flex-col gap-7">
        <span class="v4-mono text-[13px]">Q 02 / 04</span>
        <h2 class="m-0 font-serif text-[28px] font-black leading-[1.3] md:text-[40px]">{{ t('service_home_care.survey.step2_title') }}</h2>
        <div class="grid gap-x-8 gap-y-6 md:grid-cols-2">
          <div class="hc-fl">
            <label for="hc-group" class="hc-lb" :class="validationErrors.groupName ? 'error-label' : ''">{{ t('service_home_care.survey.group_name') }}</label>
            <input id="hc-group" v-model="surveyData.groupName" type="text" class="hc-in" :class="validationErrors.groupName ? 'is-err' : ''" :placeholder="t('service_home_care.survey.group_name_placeholder')" />
            <p v-if="validationErrors.groupName" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </div>
          <div class="hc-fl">
            <span class="hc-lb">{{ t('service_home_care.survey.still_operating') }}</span>
            <div class="hc-cks">
              <button
                v-for="opt in [{ l: t('service_home_care.survey.yes'), v: true }, { l: t('service_home_care.survey.no'), v: false }]"
                :key="opt.l"
                type="button"
                class="hc-ck"
                :class="surveyData.isRunning === opt.v ? 'is-on' : ''"
                :aria-pressed="surveyData.isRunning === opt.v"
                @click="surveyData.isRunning = opt.v"
              ><span class="hc-box" aria-hidden="true" />{{ opt.l }}</button>
            </div>
          </div>
          <fieldset class="hc-fl">
            <legend class="hc-lb mb-2" :class="validationErrors.createReason ? 'error-label' : ''">{{ t('service_home_care.survey.founded_how') }}</legend>
            <div class="hc-cks flex-col">
              <label v-for="opt in foundedByOptions" :key="opt" class="hc-ck" :class="surveyData.createReason === opt ? 'is-on' : ''">
                <input v-model="surveyData.createReason" type="radio" name="hc-create" :value="opt" />{{ opt }}
              </label>
            </div>
            <input
              v-if="surveyData.createReason === t('service_home_care.survey.other')"
              v-model="surveyData.createReasonOther"
              type="text"
              class="hc-in mt-2"
              :placeholder="t('service_home_care.survey.please_specify')"
              :aria-label="t('service_home_care.survey.please_specify')"
            />
            <p v-if="validationErrors.createReason" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </fieldset>
          <fieldset class="hc-fl">
            <legend class="hc-lb mb-2" :class="validationErrors.location ? 'error-label' : ''">{{ t('service_home_care.survey.admin_location_label') }}</legend>
            <div class="hc-cks flex-col">
              <label v-for="opt in adminLocationOptions" :key="opt" class="hc-ck" :class="surveyData.location === opt ? 'is-on' : ''">
                <input v-model="surveyData.location" type="radio" name="hc-location" :value="opt" />{{ opt }}
              </label>
            </div>
            <input
              v-if="surveyData.location === t('service_home_care.survey.other')"
              v-model="surveyData.locationOther"
              type="text"
              class="hc-in mt-2"
              :placeholder="t('service_home_care.survey.please_specify')"
              :aria-label="t('service_home_care.survey.please_specify')"
            />
            <p v-if="validationErrors.location" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </fieldset>
          <fieldset class="hc-fl md:col-span-2">
            <legend class="hc-lb mb-2" :class="validationErrors.joinMotivation ? 'error-label' : ''">{{ t('service_home_care.survey.motivation_label') }}</legend>
            <div class="hc-cks">
              <label v-for="opt in motivationOptions" :key="opt" class="hc-ck" :class="surveyData.joinMotivation.includes(opt) ? 'is-on' : ''">
                <input v-model="surveyData.joinMotivation" type="checkbox" :value="opt" :disabled="surveyData.joinMotivation.length >= 3 && !surveyData.joinMotivation.includes(opt)" />{{ opt }}
              </label>
            </div>
            <p v-if="validationErrors.joinMotivation" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </fieldset>
        </div>
        <div class="hc-nav">
          <button type="button" class="v4-btn-link" @click="goToPrev">← {{ t('service_home_care.survey.prev_step') }}</button>
          <button type="button" class="hc-nx" @click="goToNext">{{ t('service_home_care.survey.next_step') }} <span aria-hidden="true">→</span></button>
        </div>
      </div>

      <!-- Step 3：未加入 -->
      <div v-else-if="surveyStep === 3" class="flex flex-col gap-7">
        <span class="v4-mono text-[13px]">Q 02 / 04</span>
        <h2 class="m-0 font-serif text-[28px] font-black leading-[1.3] md:text-[40px]">{{ t('service_home_care.survey.step3_title') }}</h2>
        <fieldset class="hc-fl">
          <legend class="hc-lb mb-2" :class="validationErrors.notJoinReason ? 'error-label' : ''">{{ t('service_home_care.survey.step3_subtitle') }}</legend>
          <div class="hc-cks">
            <label v-for="opt in notJoiningReasonsOptions" :key="opt" class="hc-ck" :class="surveyData.notJoinReason.includes(opt) ? 'is-on' : ''">
              <input v-model="surveyData.notJoinReason" type="checkbox" :value="opt" :disabled="surveyData.notJoinReason.length >= 3 && !surveyData.notJoinReason.includes(opt)" />{{ opt }}
            </label>
          </div>
          <p v-if="validationErrors.notJoinReason" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
        </fieldset>
        <input
          v-if="surveyData.notJoinReason.includes(t('service_home_care.survey.other'))"
          v-model="surveyData.notJoinReasonOther"
          type="text"
          class="hc-in max-w-[540px]"
          :placeholder="t('service_home_care.survey.please_specify_reason')"
          :aria-label="t('service_home_care.survey.please_specify_reason')"
        />
        <div class="hc-nav">
          <button type="button" class="v4-btn-link" @click="goToPrev">← {{ t('service_home_care.survey.prev_step') }}</button>
          <button type="button" class="hc-nx" @click="goToNext">{{ t('service_home_care.survey.next_step') }} <span aria-hidden="true">→</span></button>
        </div>
      </div>

      <!-- Step 4：加盟意願＋聯絡方式 -->
      <div v-else-if="surveyStep === 4" class="flex flex-col gap-7">
        <span class="v4-mono text-[13px]">Q 03 / 04</span>
        <h2 class="m-0 max-w-[22em] font-serif text-[22px] font-black leading-[1.45] md:text-[34px]">{{ t('service_home_care.survey.step4_question') }}</h2>
        <div class="hc-cks">
          <button
            v-for="opt in [{ l: t('service_home_care.survey.step4_yes'), v: true }, { l: t('service_home_care.survey.step4_no'), v: false }]"
            :key="opt.l"
            type="button"
            class="hc-ck min-h-16 text-lg font-bold"
            :class="surveyData.motivationBySupport === opt.v ? 'is-on' : ''"
            :aria-pressed="surveyData.motivationBySupport === opt.v"
            @click="surveyData.motivationBySupport = opt.v"
          ><span class="hc-box" aria-hidden="true" />{{ opt.l }}</button>
        </div>
        <fieldset class="hc-fl">
          <legend class="hc-lb mb-2" :class="validationErrors.expectService ? 'error-label' : ''">{{ t('service_home_care.survey.desired_services_label') }}</legend>
          <div class="hc-cks">
            <label v-for="svc in desiredServicesOptions" :key="svc" class="hc-ck" :class="surveyData.expectService.includes(svc) ? 'is-on' : ''">
              <input v-model="surveyData.expectService" type="checkbox" :value="svc" />{{ svc }}
            </label>
          </div>
          <p v-if="validationErrors.expectService" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
        </fieldset>

        <div class="mt-6 flex flex-col gap-2.5 border-t border-foundation-blue pt-8">
          <span class="v4-mono text-[13px]">Q 04 / 04</span>
          <h3 class="m-0 font-serif text-[28px] font-black leading-[1.3] md:text-[40px]">{{ t('service_home_care.survey.contact_title') }}</h3>
          <p class="m-0 text-base">{{ t('service_home_care.survey.contact_subtitle') }} <span class="v4-mono text-xs">{{ t('service_home_care.v4.required_mark') }}</span></p>
        </div>
        <div class="grid gap-x-6 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
          <div class="hc-fl">
            <label for="hc-clinic" class="hc-lb" :class="validationErrors.clinicName ? 'error-label' : ''">{{ t('service_home_care.survey.clinic_name') }} ＊</label>
            <input id="hc-clinic" v-model="surveyData.userInfo.clinicName" type="text" class="hc-in" :class="validationErrors.clinicName ? 'is-err' : ''" />
            <p v-if="validationErrors.clinicName" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </div>
          <div class="hc-fl">
            <label for="hc-name" class="hc-lb" :class="validationErrors.name ? 'error-label' : ''">{{ t('service_home_care.survey.contact_person') }} ＊</label>
            <input id="hc-name" v-model="surveyData.userInfo.name" type="text" class="hc-in" :class="validationErrors.name ? 'is-err' : ''" :placeholder="t('service_home_care.survey.name_placeholder')" />
            <p v-if="validationErrors.name" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </div>
          <div class="hc-fl">
            <span class="hc-lb" aria-hidden="true">&nbsp;</span>
            <select v-model="surveyData.userInfo.jobTitle" class="hc-in hc-select" :class="validationErrors.jobTitle ? 'is-err' : ''" :aria-label="t('service_home_care.survey.select_job_title')">
              <option value="" disabled>{{ t('service_home_care.survey.select_job_title') }}</option>
              <option v-for="title in jobTitleOptions" :key="title" :value="title">{{ title }}</option>
            </select>
            <p v-if="validationErrors.jobTitle" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </div>
          <div class="hc-fl">
            <label for="hc-tel" class="hc-lb" :class="validationErrors.tel || validationErrors.email ? 'error-label' : ''">{{ t('service_home_care.survey.contact_method') }} ＊</label>
            <input id="hc-tel" v-model="surveyData.userInfo.tel" type="tel" class="hc-in" :class="validationErrors.tel ? 'is-err' : ''" :placeholder="t('service_home_care.survey.phone_placeholder')" />
            <p v-if="validationErrors.tel" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </div>
          <div class="hc-fl">
            <span class="hc-lb" aria-hidden="true">&nbsp;</span>
            <input v-model="surveyData.userInfo.mobile" type="tel" class="hc-in" :class="validationErrors.mobile ? 'is-err' : ''" :placeholder="t('service_home_care.survey.mobile_placeholder')" :aria-label="t('service_home_care.survey.mobile_placeholder')" />
            <p v-if="validationErrors.mobile" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </div>
          <div class="hc-fl">
            <span class="hc-lb" aria-hidden="true">&nbsp;</span>
            <input v-model="surveyData.userInfo.email" type="email" class="hc-in" :class="validationErrors.email ? 'is-err' : ''" :placeholder="t('service_home_care.survey.email_placeholder')" :aria-label="t('service_home_care.survey.email_placeholder')" />
            <p v-if="validationErrors.email" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </div>
          <fieldset class="hc-fl md:col-span-2 lg:col-span-3">
            <legend class="hc-lb mb-2" :class="validationErrors.clinicType ? 'error-label' : ''">{{ t('service_home_care.survey.clinic_type_label') }} ＊</legend>
            <div class="hc-cks">
              <label v-for="type in clinicTypeOptions" :key="type" class="hc-ck" :class="surveyData.userInfo.clinicType.includes(type) ? 'is-on' : ''">
                <input v-model="surveyData.userInfo.clinicType" type="checkbox" :value="type" />{{ type }}
              </label>
            </div>
            <p v-if="validationErrors.clinicType" class="hc-err">{{ t('service_home_care.survey.required_field') }}</p>
          </fieldset>
          <div class="hc-fl">
            <label for="hc-city" class="hc-lb" :class="validationErrors.city || validationErrors.district || validationErrors.address ? 'error-label' : ''">{{ t('service_home_care.survey.clinic_address') }} ＊</label>
            <select id="hc-city" v-model="surveyData.userInfo.city" class="hc-in hc-select" :class="validationErrors.city ? 'is-err' : ''">
              <option value="" disabled>{{ t('service_home_care.survey.select_city') }}</option>
              <option v-for="city in cityOptions" :key="city.value" :value="city.value">{{ city.label }}</option>
            </select>
          </div>
          <div class="hc-fl">
            <span class="hc-lb hidden lg:block" aria-hidden="true">&nbsp;</span>
            <select v-model="surveyData.userInfo.dist" class="hc-in hc-select" :class="validationErrors.dist ? 'is-err' : ''" :aria-label="t('service_home_care.survey.select_district')">
              <option value="" disabled>{{ t('service_home_care.survey.select_district') }}</option>
              <option v-for="dist in distOptions" :key="dist.value" :value="dist.value">{{ dist.label }}</option>
            </select>
          </div>
          <div class="hc-fl">
            <span class="hc-lb hidden lg:block" aria-hidden="true">&nbsp;</span>
            <input v-model="surveyData.userInfo.address" type="text" class="hc-in" :class="validationErrors.address ? 'is-err' : ''" :placeholder="t('service_home_care.survey.address_detail')" :aria-label="t('service_home_care.survey.address_detail')" />
          </div>
          <p v-if="validationErrors.city || validationErrors.dist || validationErrors.address" class="hc-err md:col-span-2 lg:col-span-3">{{ t('service_home_care.survey.required_field') }}</p>
          <fieldset class="hc-fl md:col-span-2 lg:col-span-3">
            <legend class="hc-lb mb-2">{{ t('service_home_care.survey.preferred_time') }}</legend>
            <div class="hc-cks">
              <label v-for="time in preferredTimeOptions" :key="time" class="hc-ck" :class="surveyData.userInfo.contactTime.includes(time) ? 'is-on' : ''">
                <input v-model="surveyData.userInfo.contactTime" type="checkbox" :value="time" />{{ time }}
              </label>
            </div>
          </fieldset>
        </div>
        <div class="hc-nav flex-col-reverse items-start gap-4 md:flex-row md:items-center">
          <button type="button" class="v4-btn-link" @click="goToPrev">← {{ t('service_home_care.survey.back_to_modify') }}</button>
          <span class="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-5">
            <span class="text-sm">{{ t('service_home_care.survey.submit_note') }}</span>
            <button type="button" class="hc-nx" :disabled="isSubmitting" @click="submitSurvey">{{ t('service_home_care.survey.submit_button') }} <span aria-hidden="true">→</span></button>
          </span>
        </div>
      </div>

      <!-- Step 5：送出成功（目前流程改為開啟郵件程式，保留此畫面） -->
      <div v-else-if="surveyStep === 5" class="flex flex-col items-start gap-6">
        <span class="v4-mono text-[13px]">{{ t('service_home_care.v4.submitted') }}</span>
        <h2 class="m-0 font-serif text-[40px] font-black leading-[1.2] md:text-[64px]"><span class="bg-foundation-beige">{{ t('service_home_care.survey.success_title') }}</span></h2>
        <p class="m-0 max-w-[34em] text-lg leading-[1.9]">{{ t('service_home_care.survey.success_message') }}{{ t('service_home_care.survey.success_team_message') }}</p>
        <div class="flex flex-wrap items-center gap-6">
          <a href="tel:0287585858" class="inline-flex h-14 items-center bg-foundation-orange px-6 text-[19px] font-bold text-white no-underline">{{ t('service_home_care.v4.call_us') }}</a>
          <button type="button" class="v4-btn-link" @click="resetSurvey">{{ t('service_home_care.survey.success_reset_button') }}</button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div v-if="toast.show" role="status" class="fixed right-4 top-24 z-[200] flex max-w-md items-start gap-4 border border-foundation-blue bg-paper px-5 py-4 md:right-8">
      <span aria-hidden="true" class="mt-1.5 h-3 w-3 flex-none" :class="toast.type === 'success' ? 'bg-foundation-blue' : 'bg-foundation-orange'" />
      <p class="m-0 flex-1 text-sm font-bold">{{ toast.message }}</p>
      <button type="button" class="v4-btn-link !min-h-0 text-sm" @click="closeToast">×</button>
    </div>
  </div>
</template>

<style scoped>
.hc-fl { display: flex; flex-direction: column; gap: 8px; min-width: 0; border: 0; margin: 0; padding: 0; }
.hc-lb { font-family: "JetBrains Mono", "Noto Sans TC", monospace; font-size: 12px; letter-spacing: .04em; padding: 0; }
.hc-in { box-sizing: border-box; height: 52px; width: 100%; padding: 0 14px; border: 1px solid #1e40af; border-radius: 0; background: #FAF9F6; color: #1e40af; font-size: 16px; }
.hc-in::placeholder { color: #4b5fa8; }
.hc-in.is-err { border-color: #f06e00; border-width: 2px; }
.hc-select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231e40af' stroke-width='1.5'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 14px center; background-size: 12px; padding-right: 36px; }
.hc-err { margin: 0; padding-left: 10px; border-left: 3px solid #f06e00; font-size: 14px; font-weight: 700; }
.hc-cks { display: flex; flex-wrap: wrap; padding: 1px 0 0 1px; }
.hc-ck { display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 16px; border: 1px solid #1e40af; margin: -1px 0 0 -1px; cursor: pointer; font-size: 15px; background: #FAF9F6; color: #1e40af; text-align: left; }
.hc-ck input, .hc-box { appearance: none; -webkit-appearance: none; flex: none; width: 14px; height: 14px; border: 1px solid #1e40af; border-radius: 0; margin: 0; background: #FAF9F6; }
.hc-ck input:checked, .hc-ck.is-on .hc-box { background: #1e40af; }
.hc-ck input:disabled { opacity: .35; }
.hc-ck.is-on { background: #ffdc8c; }
.hc-ck:has(input:disabled) { cursor: not-allowed; color: #4b5fa8; }
.hc-yn { box-sizing: border-box; cursor: pointer; flex: 1 1 0; min-height: 150px; padding: 24px 28px; border: 1px solid #1e40af; background: #FAF9F6; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; gap: 10px; color: #1e40af; text-align: left; }
.hc-yn:hover { background: #ffdc8c; }
.hc-nx { display: inline-flex; align-items: center; gap: 12px; height: 56px; padding: 0 28px; border: 0; background: #1e40af; color: #fff; font-size: 17px; font-weight: 700; cursor: pointer; }
.hc-nx:hover { background: #1a3895; }
.hc-nx:disabled { opacity: .5; cursor: not-allowed; }
.hc-nav { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #b4b4b4; padding-top: 16px; }
</style>
