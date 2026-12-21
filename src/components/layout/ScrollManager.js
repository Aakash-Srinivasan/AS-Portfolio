import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Resets scroll on navigation and moves focus to <main> so keyboard and
// screen reader users start at the new page rather than at the old position.
// A hash link (for example /about#expertise) scrolls to its target instead.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const isFirst = firstRender.current;
    firstRender.current = false;

    if (hash) {
      // The target may not exist yet if the page is still loading lazily.
      let attempts = 0;
      const seek = () => {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView();
          return;
        }
        attempts += 1;
        if (attempts < 20) window.setTimeout(seek, 50);
      };
      seek();
      return;
    }

    window.scrollTo(0, 0);
    if (isFirst) return;
    const main = document.getElementById("main");
    if (main) main.focus({ preventScroll: true });
  }, [pathname, hash]);

  return null;
}
