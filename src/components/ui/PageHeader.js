import React from "react";

export default function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <header className="page-header reveal">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="page-header__title">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </header>
  );
}
