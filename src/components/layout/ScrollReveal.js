import { useEffect } from "react";

// Adds `in-view` to `.reveal` elements as they enter the viewport. A mutation
// observer picks up elements that appear after route changes or lazy loading,
// so nothing is left hidden. Reduced-motion users get the content immediately.
export default function ScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const reveal = (element) => element.classList.add("in-view");

    if (reduceMotion || !("IntersectionObserver" in window)) {
      const revealAll = () =>
        document.querySelectorAll(".reveal:not(.in-view)").forEach(reveal);
      revealAll();
      const fallbackObserver = new MutationObserver(revealAll);
      fallbackObserver.observe(document.body, { childList: true, subtree: true });
      return () => fallbackObserver.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const seen = new WeakSet();
    const scan = () => {
      document.querySelectorAll(".reveal:not(.in-view)").forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        observer.observe(element);
      });
    };

    scan();
    let frame = 0;
    const mutationObserver = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
