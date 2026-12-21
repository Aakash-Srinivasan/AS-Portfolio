import React from "react";

export default function TagList({ items, label, variant = "default", className = "" }) {
  if (!items || items.length === 0) return null;
  return (
    <ul
      className={`tag-list${className ? ` ${className}` : ""}`}
      aria-label={label}
    >
      {items.map((item) => (
        <li key={item} className={`tag tag--${variant}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}
