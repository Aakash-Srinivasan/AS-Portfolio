import React from "react";

// Catches render errors and failed lazy-chunk loads (for example after a new
// deploy replaces old files) and offers a reload instead of a blank page.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error("Page failed to render:", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="container page page--center" role="alert">
        <h1 className="page-header__title">Something went wrong</h1>
        <p className="lead">The page could not be loaded. Reloading usually fixes it.</p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => window.location.reload()}
        >
          <span>Reload the page</span>
        </button>
      </div>
    );
  }
}
