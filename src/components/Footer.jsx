import { useNavigate } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bbs-footer">
      <div className="bbs-footer-container">
        <div className="bbs-footer-grid">
          {/* FOOTER BRAND */}
          <div className="bbs-footer-brand">
            <div className="bbs-footer-brand-row">
              <svg viewBox="0 0 40 40" width="32" height="32" fill="none" aria-hidden="true">
                <path
                  d="M4 9.5C4 7.8 5.4 6.6 7.1 6.9C11.4 7.7 15.8 9.2 19 11.4V32.5C15.6 30.6 11.1 29.3 6.6 28.7C5.1 28.5 4 27.2 4 25.7V9.5Z"
                  fill="#E60012"
                />
                <path
                  d="M36 9.5C36 7.8 34.6 6.6 32.9 6.9C28.6 7.7 24.2 9.2 21 11.4V32.5C24.4 30.6 28.9 29.3 33.4 28.7C34.9 28.5 36 27.2 36 25.7V9.5Z"
                  fill="#2A2A2A"
                  stroke="#555555"
                  strokeWidth="1"
                />
                <path
                  d="M7.5 11.2C11.1 11.9 14.5 13.1 17 14.7V27.6C14.1 26.2 10.8 25.2 7.5 24.7V11.2Z"
                  fill="#FFFFFF"
                  fillOpacity="0.94"
                />
                <path
                  d="M32.5 11.2C28.9 11.9 25.5 13.1 23 14.7V27.6C25.9 26.2 29.2 25.2 32.5 24.7V11.2Z"
                  fill="#FFFFFF"
                  fillOpacity="0.94"
                />
              </svg>
              <h2>
                BiharBoard<span>Study</span>
              </h2>
            </div>

            <p>
              Bihar Board Class 10 &amp; 12 students ke liye simple aur useful
              study platform.
            </p>

            <div className="bbs-footer-creator-pill">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#E60012" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
              </svg>
              <span>Website Created &amp; Managed By</span>
              <strong>KRISHNA</strong>
            </div>

            <span className="bbs-footer-copy">
              © 2026 BiharBoardStudy
            </span>
          </div>

          {/* QUICK LINKS */}
          <div className="bbs-footer-col bbs-footer-col--links">
            <h3>Quick Links</h3>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/")}>
              <span>Home</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/class-10")}>
              <span>Class 10</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/class-12")}>
              <span>Class 12</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/pyq")}>
              <span>PYQ</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
          </div>

          {/* RESOURCES */}
          <div className="bbs-footer-col bbs-footer-col--resources">
            <h3>Resources</h3>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/notes")}>
              <span>Notes</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/class-10")}>
              <span>Model Papers</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/class-12")}>
              <span>Important Questions</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
            <button type="button" className="bbs-footer-link" onClick={() => navigate("/about")}>
              <span>About</span>
              <span className="bbs-footer-link-chevron" aria-hidden="true">›</span>
            </button>
          </div>

          {/* SOCIAL */}
          <div className="bbs-footer-col bbs-footer-col--social">
            <h3>Follow Us</h3>
            <div className="bbs-footer-social-inline">
              <div className="bbs-social-row">
                <button
                  type="button"
                  className="bbs-social-btn"
                  aria-label="Instagram"
                  onClick={() =>
                    window.open(
                      "https://www.instagram.com/krishna_2026h/",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </button>

                <button
                  type="button"
                  className="bbs-social-btn"
                  aria-label="Creator Profile"
                  onClick={() =>
                    window.open(
                      "https://www.instagram.com/krishna_2026h/",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </button>
              </div>

              <span className="bbs-footer-social-divider" aria-hidden="true" />

              <a
                href="https://www.instagram.com/krishna_2026h/"
                target="_blank"
                rel="noopener noreferrer"
                className="bbs-footer-handle"
              >
                @krishna_2026h
              </a>
            </div>
          </div>
        </div>

        <div className="bbs-footer-bottom">
          <span>Made for Bihar Board Students</span>
          <span>
            Designed &amp; Managed by <strong>KRISHNA</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
