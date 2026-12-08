import { useScrolledPast } from "../../hooks/useScrolledPast";
import { FiArrowUp } from "react-icons/fi";

export function BackToTop() {
  const visible = useScrolledPast("150vh");

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.querySelector("#top a, #top button")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`back-to-top fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full border border-rule bg-paper text-ink shadow-lg transition-[opacity,transform] duration-200 hover:border-ink sm:bottom-8 sm:right-8 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <FiArrowUp size={20} />
    </button>
  );
}
