import React from "react";

export default function StatGrid({ stats, className = "" }) {
  return (
    <dl className={`stat-grid${className ? ` ${className}` : ""}`}>
      {stats.map((stat) => (
        <div
          key={stat.id}
          className={`stat${/^\d/.test(stat.value) ? "" : " stat--text"}`}
        >
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
