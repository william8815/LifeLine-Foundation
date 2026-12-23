// v4 消息版面用的顯示輔助：從 formatFBNews 的結果推出標題、摘要、封面、媒體類型
const TAG = /#[\u4e00-\u9fa5a-zA-Z0-9_]+/g;
const URL = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/g;

const clip = (s, n) => (s.length > n ? s.slice(0, n) + "…" : s);
const lines = (message) =>
  (message || "")
    .replace(TAG, "")
    .replace(URL, "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

/** 貼文第一行（去掉標籤與網址），作為標題 */
export const postTitle = (item) => clip(lines(item?.message)[0] || "", 60);

/** 第一行之後的內文，作為摘要 */
export const postSummary = (item) => clip(lines(item?.message).slice(1).join(" "), 140);

/** 封面圖：full_picture，沒有就用第一個附件的圖或影片縮圖 */
export const postCover = (item) => {
  if (item?.full_picture) return item.full_picture;
  const m = (item?.media || []).find((x) => x.src || x.thumbnail);
  return m ? m.src || m.thumbnail : "";
};

/** 媒體類型：video／photo／text */
export const postKind = (item) => {
  const media = item?.media || [];
  if (media.some((m) => m.type === "video")) return "video";
  if (item?.full_picture || media.some((m) => m.type === "photo")) return "photo";
  return "text";
};

/** 2026-12-18 → 2026.12.18 */
export const dotDate = (d) => (d || "").replace(/-/g, ".");

// 粉絲專頁連結（頁尾與最新消息共用）；抓貼文用的 PAGE_ID 在 views/news/index.vue，不受影響
export const FB_PAGE_URL = "https://www.facebook.com/profile.php?id=100070009235861&locale=zh_TW";
