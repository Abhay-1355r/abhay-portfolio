import React from "react";

export function PortfolioPreview() {
  return (
    <div className="project-art project-art-portfolio" aria-hidden="true">
      <div className="preview-browser">
        <div className="window-bar">
          <i />
          <i />
          <i />
          <span>abhay-portfolio / src / App.jsx</span>
        </div>
        <div className="preview-portfolio-body">
          <div className="preview-mini-nav">
            <strong>
              AS<span>.</span>
            </strong>
            <div>
              <span className="pill-yellow" />
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="preview-mini-hero">
            <div className="preview-mini-copy">
              <div className="preview-line-sm pink" />
              <div className="preview-name-box">
                <div className="preview-line-lg" />
                <div className="preview-line-lg short" />
              </div>
              <div className="preview-pill-row">
                <span className="tag-y" />
                <span className="tag-m" />
                <span className="tag-l" />
              </div>
              <div className="preview-btn-row">
                <span className="btn-y" />
                <span className="btn-o" />
              </div>
            </div>
            <div className="preview-mini-polaroid">
              <div className="mini-tape" />
              <div className="mini-photo" />
              <div className="mini-cap" />
            </div>
          </div>
        </div>
      </div>
      <div className="project-stamp">
        LIVE
        <br />
        SITE
      </div>
    </div>
  );
}
