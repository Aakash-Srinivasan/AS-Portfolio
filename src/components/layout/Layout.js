import React, { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollManager from "./ScrollManager";
import ScrollReveal from "./ScrollReveal";
import FloatingResume from "./FloatingResume";
import ErrorBoundary from "./ErrorBoundary";
import { useSeo } from "../../hooks/useSeo";

function PageFallback() {
  return (
    <div className="container page page-fallback" role="status" aria-live="polite">
      <p className="muted">Loading...</p>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useSeo();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="starfield" aria-hidden="true" />
      <Header />
      <ScrollManager />
      <ScrollReveal />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <FloatingResume />
    </>
  );
}
