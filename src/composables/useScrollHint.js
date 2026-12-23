// 橫向捲動列的「滑動 →」提示：右邊還有內容時 canMore 為 true；more() 往右捲一段
import { ref, onMounted, onBeforeUnmount } from "vue";

export function useScrollHint(scroller) {
  const canMore = ref(false);
  const measure = () => {
    const el = scroller.value;
    if (!el) return;
    canMore.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
  };
  const more = () => scroller.value && scroller.value.scrollBy({ left: 160, behavior: "smooth" });
  // 把某個連結捲進可見範圍（例如目前頁面／章節）
  const reveal = (link, smooth = true) => {
    const el = scroller.value;
    if (!el || !link) return;
    if (
      link.offsetLeft < el.scrollLeft ||
      link.offsetLeft + link.offsetWidth > el.scrollLeft + el.clientWidth
    ) {
      el.scrollTo({ left: link.offsetLeft - 24, behavior: smooth ? "smooth" : "auto" });
    }
  };
  onMounted(() => {
    measure();
    window.addEventListener("resize", measure);
  });
  onBeforeUnmount(() => window.removeEventListener("resize", measure));
  return { canMore, measure, more, reveal };
}
