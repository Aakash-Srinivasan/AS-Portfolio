import React from "react";
import { Link } from "react-router-dom";

const isExternal = (href) => /^https?:\/\//.test(href || "");

// One link component for every button-like action. Internal routes use the
// router, external URLs open in a new tab safely, and `download` is passed
// through for the resume PDF.
export default function ActionLink({
  to,
  href,
  download,
  variant = "primary",
  icon,
  iconAfter,
  className = "",
  children,
  ...rest
}) {
  const classes = `btn btn--${variant}${className ? ` ${className}` : ""}`;
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {iconAfter}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const external = isExternal(href);
  return (
    <a
      href={href}
      className={classes}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {content}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
