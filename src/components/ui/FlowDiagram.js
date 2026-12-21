import React from "react";

// A responsive step diagram: horizontal on wide screens, vertical on narrow
// ones. Rendered as an ordered list so the sequence is available to
// assistive technology.
export default function FlowDiagram({ title, steps }) {
  return (
    <figure className="flow">
      <figcaption className="flow__title">{title}</figcaption>
      <ol className="flow__steps">
        {steps.map((step, index) => (
          <li key={step.label} className="flow__step">
            <span className="flow__index" aria-hidden="true">
              {index + 1}
            </span>
            <strong>{step.label}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
