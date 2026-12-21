import React from "react";

const KIND_LABELS = {
  screenshot: "App screenshot",
  mockup: "App mockup",
  artwork: "Illustrative artwork",
};

// One visual treatment for every project. Real app screenshots sit in a phone
// frame. Everything else (logos, artwork, mockups) fills the same plate, and
// anything that is not a screenshot of the running app says so.
export default function ProjectThumb({ project, className = "", eager = false }) {
  const {
    thumbnail,
    thumbnailAlt,
    thumbnailTone = "light",
    thumbnailKind = "logo",
    screenshot,
    screenshotAlt,
  } = project;

  const loading = eager ? "eager" : "lazy";

  if (screenshot) {
    return (
      <div className={`thumb thumb--showcase${className ? ` ${className}` : ""}`}>
        <div className="phone">
          <img
            src={screenshot}
            alt={screenshotAlt || thumbnailAlt}
            width="360"
            height="760"
            loading={loading}
            decoding="async"
          />
        </div>
        <span className="thumb__label">{KIND_LABELS.screenshot}</span>
      </div>
    );
  }

  const label = KIND_LABELS[thumbnailKind];

  return (
    <div className={`thumb thumb--${thumbnailTone}${className ? ` ${className}` : ""}`}>
      <img
        src={thumbnail}
        alt={thumbnailAlt}
        width="480"
        height="300"
        loading={loading}
        decoding="async"
      />
      {label && <span className="thumb__label">{label}</span>}
    </div>
  );
}
