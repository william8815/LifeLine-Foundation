// 全站頁面與已改成 v4 的頁面（各頁任務完成時把路徑加進 V4_ROUTES）
const ALL_ROUTES = [
  '/', '/service-risk-check', '/service-emergency', '/service-fall-detection',
  '/service-tracking', '/service-home-care', '/news', '/news-detail',
  '/about-origin', '/about-org', '/about-history', '/donate', '/contact', '/links',
]
const V4_ROUTES = ['/', '/service-risk-check', '/service-emergency', '/service-fall-detection', '/service-tracking', '/service-home-care', '/news', '/news-detail', '/about-origin', '/about-org', '/about-history', '/contact', '/links', '/donate']
module.exports = { ALL_ROUTES, V4_ROUTES }
