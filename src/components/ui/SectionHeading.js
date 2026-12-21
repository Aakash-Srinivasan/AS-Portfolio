import React from "react";

export default function SectionHeading({ eyebrow, title, lead, id, action }) {
  return (
    <div className="section-heading reveal">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action}
    </div>
  );
}
