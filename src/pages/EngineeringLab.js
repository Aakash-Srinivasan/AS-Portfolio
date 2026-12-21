import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import TagList from "../components/ui/TagList";
import { labEntries } from "../data/lab";
import "./lab.css";

const demos = {
  "document-processing": lazy(() => import("../components/lab/DocumentDemo")),
  "gesture-animation": lazy(() => import("../components/lab/SwipeDemo")),
  "offline-first": lazy(() => import("../components/lab/OfflineDemo")),
  "mobile-testing": lazy(() => import("../components/lab/TestingDemo")),
};

// Mounts a demo only when its slot is close to the viewport, so the lab page
// loads quickly and idle demos cost nothing.
function DemoSlot({ id, title }) {
  const slotRef = useRef(null);
  const [active, setActive] = useState(false);
  const Demo = demos[id];

  useEffect(() => {
    const element = slotRef.current;
    if (!element || active) return undefined;
    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div ref={slotRef} className="demo-slot">
      {active ? (
        <Suspense fallback={<p className="demo-slot__loading">Loading demo...</p>}>
          <Demo />
        </Suspense>
      ) : (
        <p className="demo-slot__loading">{title} demo loads as you scroll.</p>
      )}
    </div>
  );
}

export default function EngineeringLab() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Engineering Lab"
        title="Mobile engineering, hands on"
        lead="Four areas of mobile engineering I have worked in, each with a small interactive demonstration you can try in the browser."
      />

      <p className="callout reveal">
        These are conceptual demonstrations of mobile engineering techniques, built
        for the web with generic sample data. They are not the production apps and
        contain no client code or data.
      </p>

      {labEntries.map((entry, index) => (
        <section
          key={entry.id}
          className="lab-entry"
          aria-labelledby={`lab-${entry.id}`}
        >
          <div className="lab-entry__info reveal">
            <p className="eyebrow">
              {String(index + 1).padStart(2, "0")} &middot; Related to{" "}
              {entry.basedOn.join(", ")}
            </p>
            <h2 id={`lab-${entry.id}`}>{entry.title}</h2>
            <p>{entry.summary}</p>
            <TagList items={entry.techniques} label={`${entry.title} techniques`} />
          </div>
          <div className="lab-entry__demo card reveal">
            <h3 className="lab-entry__demo-title">{entry.demoTitle}</h3>
            <p className="demo-badge">Synthetic data. A browser demonstration, not the original mobile app.</p>
            <p className="muted">{entry.demoNote}</p>
            <DemoSlot id={entry.id} title={entry.title} />
          </div>
        </section>
      ))}
    </div>
  );
}
