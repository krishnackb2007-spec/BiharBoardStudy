import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import "./NavbarUser.css";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("bbs_theme") || "light";
    } catch {
      return "light";
    }
  });

  const dropdownRef = useRef(null);
  const navRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const { user, openAuthModal, logout } = useAuth();

  useEffect(() => {
    document.documentElement.setAttribute("data-bbs-theme", theme);
    try {
      localStorage.setItem("bbs_theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  // Close profile & nav dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }

      if (
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Display name
  const displayName =
    user?.displayName ||
    (user?.email ? user.email.split("@")[0] : null) ||
    (user?.phoneNumber
      ? `Student ${user.phoneNumber.slice(-4)}`
      : "Student");

  const initial = displayName.charAt(0).toUpperCase();

  const providerName =
    user?.providerData?.[0]?.providerId ||
    user?.providerId ||
    "Student";

  const formattedProvider = providerName.includes("google")
    ? "Google / Gmail"
    : providerName.includes("phone")
    ? "Mobile OTP"
    : "Email Account";

  const openAdmin = () => {
    closeMenu();
    setProfileOpen(false);
    navigate("/admin");
  };

  const goToRoute = (path) => {
    closeMenu();
    navigate(path);
  };

  const isHome = location.pathname === "/";
  const isClass10 = location.pathname.startsWith("/class-10");
  const isClass12 = location.pathname.startsWith("/class-12");

  return (
    <header className="bbs-navbar" ref={navRef}>
      <div className="bbs-navbar-container">

        {/* MOBILE HAMBURGER (LEFT ON MOBILE) */}
        <button
          className={`bbs-menu-button ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* =========================
            BRAND LOGO
        ========================== */}
        <a
          href="#home"
          className="bbs-brand"
          onClick={(e) => {
            e.preventDefault();
            goToRoute("/");
          }}
        >
          <div className="bbs-brand-icon" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
              <path
                d="M4 9.5C4 7.8 5.4 6.6 7.1 6.9C11.4 7.7 15.8 9.2 19 11.4V32.5C15.6 30.6 11.1 29.3 6.6 28.7C5.1 28.5 4 27.2 4 25.7V9.5Z"
                fill="#E50914"
              />
              <path
                d="M36 9.5C36 7.8 34.6 6.6 32.9 6.9C28.6 7.7 24.2 9.2 21 11.4V32.5C24.4 30.6 28.9 29.3 33.4 28.7C34.9 28.5 36 27.2 36 25.7V9.5Z"
                fill="#111111"
              />
              <path
                d="M7.5 11.2C11.1 11.9 14.5 13.1 17 14.7V27.6C14.1 26.2 10.8 25.2 7.5 24.7V11.2Z"
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
              <path
                d="M32.5 11.2C28.9 11.9 25.5 13.1 23 14.7V27.6C25.9 26.2 29.2 25.2 32.5 24.7V11.2Z"
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
            </svg>
          </div>

          <div className="bbs-brand-text">
            <div className="bbs-brand-main">
              BiharBoard<span>Study</span>
            </div>
            <div className="bbs-brand-sub">
              Bihar Board Study Portal
            </div>
          </div>
        </a>

        <div className="bbs-brand-divider bbs-desktop-only" aria-hidden="true" />

        {/* =========================
            DESKTOP / MOBILE NAV LINKS
        ========================== */}
        <nav
          className={`bbs-nav-links ${
            menuOpen ? "mobile-open" : ""
          }`}
          aria-label="Primary Navigation"
        >
          {/* HOME */}
          <a
            href="#home"
            className={`bbs-nav-link ${isHome ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              goToRoute("/");
            }}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10.5L12 3l9 7.5" />
              <path d="M5 9.5V20h5v-6h4v6h5V9.5" />
            </svg>
            <span>Home</span>
          </a>

          {/* CLASS 10 DROPDOWN */}
          <div className="bbs-nav-item-wrap">
            <button
              type="button"
              className={`bbs-nav-link ${isClass10 ? "active" : ""}`}
              aria-expanded={openDropdown === "class10"}
              onClick={() =>
                setOpenDropdown((prev) => (prev === "class10" ? null : "class10"))
              }
            >
              <span>Class 10</span>
              <svg
                className={`bbs-nav-chevron ${openDropdown === "class10" ? "open" : ""}`}
                viewBox="0 0 20 20"
                width="14"
                height="14"
                fill="currentColor"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>

            {openDropdown === "class10" && (
              <div className="bbs-nav-dropdown">
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-10")}>
                  <span>All Class 10 Subjects</span>
                  <span>→</span>
                </button>
                <div className="bbs-nav-dropdown-divider" />
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-10/mathematics")}>
                  <span>Mathematics</span>
                </button>
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-10/science")}>
                  <span>Science</span>
                </button>
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-10/social-science")}>
                  <span>Social Science</span>
                </button>
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-10/hindi")}>
                  <span>Hindi</span>
                </button>
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-10/english")}>
                  <span>English</span>
                </button>
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-10/sanskrit")}>
                  <span>Sanskrit</span>
                </button>
              </div>
            )}
          </div>

          {/* CLASS 12 DROPDOWN */}
          <div className="bbs-nav-item-wrap">
            <button
              type="button"
              className={`bbs-nav-link ${isClass12 ? "active" : ""}`}
              aria-expanded={openDropdown === "class12"}
              onClick={() =>
                setOpenDropdown((prev) => (prev === "class12" ? null : "class12"))
              }
            >
              <span>Class 12</span>
              <svg
                className={`bbs-nav-chevron ${openDropdown === "class12" ? "open" : ""}`}
                viewBox="0 0 20 20"
                width="14"
                height="14"
                fill="currentColor"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>

            {openDropdown === "class12" && (
              <div className="bbs-nav-dropdown">
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-12")}>
                  <span>All Class 12 Streams</span>
                  <span>→</span>
                </button>
                <div className="bbs-nav-dropdown-divider" />
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-12/science")}>
                  <span>Science Stream</span>
                </button>
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-12/commerce")}>
                  <span>Commerce Stream</span>
                </button>
                <button type="button" className="bbs-nav-dropdown-item" onClick={() => goToRoute("/class-12/arts")}>
                  <span>Arts Stream</span>
                </button>
              </div>
            )}
          </div>

          {/* MOBILE INSTAGRAM + THEME + AUTH CONTROLS */}
          <div className="bbs-mobile-only-controls">
            <a
              href="https://www.instagram.com/krishna_2026h/"
              target="_blank"
              rel="noopener noreferrer"
              className="bbs-nav-link"
              onClick={closeMenu}
              style={{ border: "1px solid var(--bbs-border)" }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span>Instagram (@krishna_2026h)</span>
              </span>
            </a>

            <button
              type="button"
              className="bbs-nav-link"
              onClick={toggleTheme}
              style={{ border: "1px solid var(--bbs-border)" }}
            >
              <span>{theme === "light" ? "🌙 Switch to Dark Mode" : "☀️ Switch to Light Mode"}</span>
            </button>

            {user ? (
              <div style={{ textAlign: "center", paddingTop: 4 }}>
                <p style={{ fontWeight: 700, marginBottom: 4, color: "var(--bbs-text)" }}>
                  {displayName}
                </p>
                <p style={{ fontSize: 12, color: "var(--bbs-text-secondary)", marginBottom: 10 }}>
                  {user.email || user.phoneNumber || "Bihar Board Student"}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <button
                    type="button"
                    className="bbs-login-btn"
                    style={{ width: "100%", justifyContent: "center", background: "#111111" }}
                    onClick={openAdmin}
                  >
                    Go to Dashboard
                  </button>
                  <button
                    type="button"
                    className="bbs-login-btn"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                  >
                    Log Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="bbs-login-btn"
                style={{ width: "100%", justifyContent: "center" }}
                onClick={() => {
                  closeMenu();
                  openAuthModal("login");
                }}
              >
                Login / Admin
              </button>
            )}
          </div>
        </nav>

        {/* =========================
            RIGHT CONTROLS (DESKTOP + MOBILE COMPACT)
        ========================== */}
        <div className="bbs-nav-actions">
          <a
            href="https://www.instagram.com/krishna_2026h/"
            target="_blank"
            rel="noopener noreferrer"
            className="bbs-instagram-btn"
            aria-label="Instagram @krishna_2026h"
            title="Instagram @krishna_2026h"
          >
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>

          <button
            type="button"
            className={`bbs-theme-toggle ${theme === "dark" ? "is-dark" : ""}`}
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={theme === "light" ? "Dark Mode" : "Light Mode"}
          >
            <span className="bbs-theme-half bbs-theme-half--moon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
              </svg>
            </span>
            <span className="bbs-theme-half bbs-theme-half--sun" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" fill="currentColor" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            </span>
          </button>

          {user ? (
            <div
              className="user-profile-container"
              ref={dropdownRef}
            >
              <button
                className="user-profile-btn"
                onClick={() => setProfileOpen(!profileOpen)}
                type="button"
                aria-label="User profile options"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={displayName}
                    className="user-avatar"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="user-avatar-placeholder">
                    {initial}
                  </div>
                )}

                <span className="user-name-short">
                  {displayName}
                </span>

                <span
                  className={`user-dropdown-caret ${
                    profileOpen ? "open" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {profileOpen && (
                <div className="user-dropdown-menu">
                  <div className="user-dropdown-header">
                    <div className="user-full-name">
                      {displayName}
                    </div>
                    <div className="user-email-phone">
                      {user.email || user.phoneNumber || "Student Account"}
                    </div>
                    <span className="user-provider-badge">
                      {formattedProvider}
                    </span>
                  </div>

                  <div className="user-dropdown-actions">
                    <button
                      className="user-dropdown-item"
                      type="button"
                      style={{ color: "#111111", marginBottom: "4px" }}
                      onClick={openAdmin}
                    >
                      <span>📊</span>
                      <span>Admin Dashboard</span>
                    </button>

                    <button
                      className="user-dropdown-item"
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                    >
                      <span>🚪</span>
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              className="bbs-login-btn"
              type="button"
              onClick={() => openAuthModal("login")}
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
              <span>Login</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;
