"use client";
import { ArrowUp } from "lucide-react";

function ScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      title="Scroll To Top Button"
      type="button"
      onClick={scrollToTop}
      className="px-6 py-2 rounded-full bg-linear-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 transition-all hover:scale-105 flex items-center gap-2 shadow-lg"
    >
      <span>Back to Top</span>
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}

export default ScrollToTop;
