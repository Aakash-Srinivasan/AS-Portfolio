import React, { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { highlight } from "./highlight";

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for non-secure contexts and older browsers.
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  if (!ok) throw new Error("Copy failed");
}

export default function CodeBlock({ label, language, snippet }) {
  const [status, setStatus] = useState("idle");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await copyText(snippet);
      setStatus("copied");
    } catch (error) {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  };

  const tokens = highlight(snippet, language);

  return (
    <figure className="code">
      <figcaption>
        <span className="code__lang">{language}</span>
        <span className="code__label">{label}</span>
        <span className="code__note">Illustrative example</span>
        <button
          type="button"
          className="code__copy"
          onClick={handleCopy}
          aria-label={`Copy ${language} code: ${label}`}
        >
          {status === "copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          <span>{status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy"}</span>
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {status === "copied" ? "Code copied to the clipboard." : status === "failed" ? "Could not copy the code." : ""}
        </span>
      </figcaption>
      {/* Focusable so keyboard users can scroll long lines. */}
      <pre tabIndex={0} aria-label={`${language} code sample: ${label}`}>
        <code>
          {tokens.map((token, i) =>
            token.type === "plain" || token.type === "space" || token.type === "punct" ? (
              token.value
            ) : (
              <span key={i} className={`tok tok--${token.type}`}>
                {token.value}
              </span>
            )
          )}
        </code>
      </pre>
    </figure>
  );
}
