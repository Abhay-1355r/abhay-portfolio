import React from "react";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const homeHref = import.meta.env.BASE_URL || "/";

  return (
    <main className="not-found-page paper-grid" id="main">
      <div className="not-found-card paper-card">
        <p className="not-found-code">404</p>
        <h1>Page not found.</h1>
        <p className="not-found-copy">
          The route you requested does not exist on this portfolio. Head back to the main page to
          view projects, education, and resume details.
        </p>
        <a className="paper-button paper-button-primary" href={homeHref}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
        </a>
      </div>
    </main>
  );
}
