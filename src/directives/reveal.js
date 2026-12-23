/* global IntersectionObserver */
// v-reveal：捲動進入畫面時淡入上移（v4 第二輪動畫）
// 只對「掛載時在畫面以外」的元素加隱藏狀態，所以預渲染 HTML 與首屏內容永遠可見；
// 系統設定「減少動態效果」或瀏覽器不支援 IntersectionObserver 時完全不作用。
// 用法：v-reveal 或 v-reveal="{ delay: 120 }"（毫秒，同組依序延遲）；{ off: true } 時不作用
let observer = null;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("v4-in");
          observer.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
  }
  return observer;
}

export function motionAllowed() {
  return (
    typeof window !== "undefined" &&
    typeof IntersectionObserver !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default {
  getSSRProps({ value }) {
    return value && value.off ? {} : { "data-reveal": "" };
  },
  mounted(el, { value }) {
    if (value && value.off) return;
    el.setAttribute("data-reveal", "");
    if (!motionAllowed()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    if (value && value.delay) el.style.setProperty("--rv-delay", `${value.delay}ms`);
    el.classList.add("v4-rv");
    getObserver().observe(el);
  },
  unmounted(el) {
    if (observer) observer.unobserve(el);
  },
};
