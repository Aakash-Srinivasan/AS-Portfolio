import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiDownload } from "react-icons/fi";
import { RESUME_PDF_PATH } from "../../data/profile";

// Appears once the visitor has scrolled past the first screen, so it never
// competes with the hero actions. Hidden on the Resume page itself.
export default function FloatingResume() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/resume") return null;

  return (
    <a
      href={RESUME_PDF_PATH}
      download
      className={`floating-resume${visible ? " is-visible" : ""}`}
      aria-label="Download resume (PDF)"
      tabIndex={visible ? 0 : -1}
    >
      <FiDownload aria-hidden="true" />
      <span>Resume</span>
    </a>
  );
}
