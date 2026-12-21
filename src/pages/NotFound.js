import React from "react";
import ActionLink from "../components/ui/ActionLink";

export default function NotFound() {
  return (
    <div className="container page page--center">
      <p className="eyebrow">404</p>
      <h1 className="page-header__title">Page not found</h1>
      <p className="lead">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="page-actions">
        <ActionLink to="/" variant="primary">
          Go to the home page
        </ActionLink>
        <ActionLink to="/projects" variant="ghost">
          Browse projects
        </ActionLink>
      </div>
    </div>
  );
}
