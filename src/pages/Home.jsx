import { useNavigate } from "react-router-dom";
import KalamQuoteBanner from "../components/KalamQuoteBanner";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  // ================= SUBJECT NAVIGATION =================
  const openSubject = (subject) => {
    navigate(`/class-10/${encodeURIComponent(subject)}`);
  };

  const class10Subjects = [
    {
      name: "Mathematics",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          {/* Yellow Set-Square Ruler */}
          <path d="M22 8L40 40H22V8Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M26 20L34 35H26V20Z" fill="#FFF3F4" />
          {/* Red Compass */}
          <circle cx="21" cy="11" r="3.2" fill="#1F2937" />
          <path d="M21 6.5V9" stroke="#1F2937" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M19.5 13.5L11.5 39" stroke="#E50914" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M22.5 13.5L30.5 39" stroke="#B80008" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M11.5 39L10.5 42" stroke="#374151" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M30.5 39L31.5 42" stroke="#374151" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15.5 27H26.5" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Science",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          {/* Base */}
          <rect x="11" y="38" width="26" height="4.5" rx="2" fill="#B80008" />
          {/* Arm */}
          <path d="M27 14C34 16 36 27 29 38" stroke="#E50914" strokeWidth="4.2" strokeLinecap="round" />
          {/* Stage */}
          <rect x="14" y="29" width="14" height="3" rx="1.5" fill="#1F2937" />
          {/* Tube */}
          <g transform="rotate(-24 21 18)">
            <rect x="17" y="7" width="7" height="17" rx="2" fill="#E50914" />
            <rect x="18" y="4.5" width="5" height="3.5" rx="1" fill="#1F2937" />
            <rect x="18.5" y="24" width="4" height="3" rx="1" fill="#374151" />
          </g>
          {/* Hinge */}
          <circle cx="29" cy="20" r="3" fill="#111111" />
          <circle cx="29" cy="20" r="1.2" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: "Social Science",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          {/* Stand */}
          <path d="M16 40H32" stroke="#B80008" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M24 35V40" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
          <path d="M15 11C10 17 10 28 17 34C22 38 30 37 35 31" stroke="#B80008" strokeWidth="2.6" strokeLinecap="round" />
          {/* Globe */}
          <circle cx="24" cy="21" r="12.5" fill="#2563EB" />
          <path d="M17 14C20 13 23 15 22 18C21 20 18 20 17 23C16 25 18 28 21 29C17 29 13 25 13 21C13 18 15 15 17 14Z" fill="#22C55E" />
          <path d="M27 12C31 13 34 17 34 21C34 24 32 27 29 28C28 25 29 23 27 21C25 19 26 15 27 12Z" fill="#22C55E" />
          <circle cx="24" cy="21" r="12.5" stroke="#1E3A8A" strokeWidth="1.2" />
        </svg>
      ),
    },
    {
      name: "Hindi",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          <path d="M6 12C12 10 19 11 24 14V37C19 34 12 33 6 35V12Z" fill="#E50914" />
          <path d="M42 12C36 10 29 11 24 14V37C29 34 36 33 42 35V12Z" fill="#B80008" />
          <path d="M8.5 14C13.5 12.5 19 13.5 23 16V33.5C19 31.5 13.5 30.8 8.5 32.2V14Z" fill="#FFFFFF" />
          <path d="M39.5 14C34.5 12.5 29 13.5 25 16V33.5C29 31.5 34.5 30.8 39.5 32.2V14Z" fill="#FFF7F7" />
          <text x="15.5" y="26.5" textAnchor="middle" fill="#111111" fontSize="13" fontWeight="900">अ</text>
          <line x1="27.5" y1="19" x2="36.5" y2="18.2" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
          <line x1="27.5" y1="23.5" x2="36.5" y2="22.7" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
          <line x1="27.5" y1="28" x2="34" y2="27.4" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "English",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          <path d="M6 12C12 10 19 11 24 14V37C19 34 12 33 6 35V12Z" fill="#E50914" />
          <path d="M42 12C36 10 29 11 24 14V37C29 34 36 33 42 35V12Z" fill="#B80008" />
          <path d="M8.5 14C13.5 12.5 19 13.5 23 16V33.5C19 31.5 13.5 30.8 8.5 32.2V14Z" fill="#FFFFFF" />
          <path d="M39.5 14C34.5 12.5 29 13.5 25 16V33.5C29 31.5 34.5 30.8 39.5 32.2V14Z" fill="#FFF7F7" />
          <text x="15.5" y="26" textAnchor="middle" fill="#E50914" fontSize="11.5" fontWeight="900" fontFamily="Georgia, serif">Aa</text>
          <line x1="27.5" y1="19" x2="36.5" y2="18.2" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
          <line x1="27.5" y1="23.5" x2="36.5" y2="22.7" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
          <line x1="27.5" y1="28" x2="34" y2="27.4" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Sanskrit",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          <rect x="7" y="10" width="34" height="4.5" rx="2.2" fill="#7F1D1D" />
          <rect x="7" y="33.5" width="34" height="4.5" rx="2.2" fill="#7F1D1D" />
          <rect x="10" y="13.5" width="28" height="21" fill="#C81E1E" />
          <circle cx="8" cy="12.2" r="2.2" fill="#F59E0B" />
          <circle cx="40" cy="12.2" r="2.2" fill="#F59E0B" />
          <circle cx="8" cy="35.7" r="2.2" fill="#F59E0B" />
          <circle cx="40" cy="35.7" r="2.2" fill="#F59E0B" />
          <text x="24" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">ॐ</text>
        </svg>
      ),
    },
  ];

  const class12Subjects = [
    {
      name: "Physics",
      path: "/class-12/science/physics",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          <path d="M13 13V24C13 30.1 17.9 35 24 35C30.1 35 35 30.1 35 24V13" stroke="#E50914" strokeWidth="7" strokeLinecap="butt" />
          <rect x="9.5" y="9" width="7" height="5" rx="1" fill="#D1D5DB" />
          <rect x="31.5" y="9" width="7" height="5" rx="1" fill="#D1D5DB" />
          <path d="M27 7L22 16H26L23 23L31 13H26.5L29.5 7H27Z" fill="#FBBF24" stroke="#D97706" strokeWidth="0.9" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: "Chemistry",
      path: "/class-12/science/chemistry",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          {/* Test Tube behind */}
          <g transform="rotate(24 33 18)">
            <rect x="30" y="7" width="6" height="22" rx="3" fill="#FCA5A5" stroke="#B80008" strokeWidth="1.5" />
          </g>
          {/* Conical Flask */}
          <path d="M19 9H27" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M20 9V17L11.5 34.5C10.5 36.6 12 39 14.3 39H31.7C34 39 35.5 36.6 34.5 34.5L26 17V9" fill="#FFFFFF" stroke="#374151" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14.8 28.5L12.3 34.2C11.8 35.6 12.8 37.2 14.4 37.2H31.6C33.2 37.2 34.2 35.6 33.7 34.2L31.2 28.5H14.8Z" fill="#E50914" />
          <circle cx="21" cy="32.5" r="1.4" fill="#FFFFFF" />
          <circle cx="26" cy="34" r="1" fill="#FFFFFF" />
          <circle cx="23" cy="24" r="1.3" fill="#E50914" />
        </svg>
      ),
    },
    {
      name: "Mathematics",
      path: "/class-12/science/mathematics",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          <path d="M24 6V42M8 33L40 15M8 15L40 33" stroke="#E50914" strokeWidth="1.5" strokeDasharray="2.5 2.5" opacity="0.55" />
          <polygon points="24,10 36,17 36,31 24,38 12,31 12,17" stroke="#E50914" strokeWidth="2.4" fill="rgba(229,9,20,0.08)" strokeLinejoin="round" />
          <path d="M12 17L24 24L36 17M24 24V38" stroke="#B80008" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="24" cy="10" r="2.2" fill="#111111" />
          <circle cx="36" cy="17" r="2.2" fill="#E50914" />
          <circle cx="12" cy="17" r="2.2" fill="#E50914" />
          <circle cx="24" cy="38" r="2.2" fill="#111111" />
        </svg>
      ),
    },
    {
      name: "Biology",
      path: "/class-12/science/biology",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          {/* Green Leaves */}
          <path d="M24 18C18 16 14 11 14 6C19 6 23 9 24 18Z" fill="#22C55E" />
          <path d="M24 18C30 16 34 11 34 6C29 6 25 9 24 18Z" fill="#16A34A" />
          {/* DNA Helix */}
          <path d="M18 19C18 24 30 25 30 30C30 35 18 36 18 41" stroke="#E50914" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 19C30 24 18 25 18 30C18 35 30 36 30 41" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <line x1="19" y1="22" x2="29" y2="22" stroke="#6B7280" strokeWidth="1.8" />
          <line x1="19" y1="30" x2="29" y2="30" stroke="#6B7280" strokeWidth="1.8" />
          <line x1="19" y1="38" x2="29" y2="38" stroke="#6B7280" strokeWidth="1.8" />
        </svg>
      ),
    },
    {
      name: "Accountancy",
      path: "/class-12/commerce/accountancy",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          {/* Calculator */}
          <rect x="22" y="10" width="18" height="27" rx="3" fill="#4B5563" />
          <rect x="25" y="13" width="12" height="5" rx="1" fill="#FCA5A5" />
          <circle cx="26.5" cy="22.5" r="1.4" fill="#FFFFFF" />
          <circle cx="31" cy="22.5" r="1.4" fill="#FFFFFF" />
          <circle cx="35.5" cy="22.5" r="1.4" fill="#E50914" />
          <circle cx="26.5" cy="27.5" r="1.4" fill="#FFFFFF" />
          <circle cx="31" cy="27.5" r="1.4" fill="#FFFFFF" />
          <circle cx="35.5" cy="27.5" r="1.4" fill="#E50914" />
          <rect x="25" y="31.5" width="7" height="2.6" rx="1" fill="#FFFFFF" />
          <circle cx="35.5" cy="32.8" r="1.4" fill="#E50914" />
          {/* Gold Coins Stack */}
          <ellipse cx="16" cy="36" rx="7" ry="2.8" fill="#D97706" />
          <ellipse cx="16" cy="33" rx="7" ry="2.8" fill="#F59E0B" />
          <ellipse cx="16" cy="30" rx="7" ry="2.8" fill="#FBBF24" />
          <ellipse cx="16" cy="27" rx="7" ry="2.8" fill="#FCD34D" />
        </svg>
      ),
    },
    {
      name: "Business Studies",
      path: "/class-12/commerce/business-studies",
      icon: (
        <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
          <rect x="9" y="29" width="6" height="10" rx="1.5" fill="#EF4444" />
          <rect x="18" y="23" width="6" height="16" rx="1.5" fill="#DC2626" />
          <rect x="27" y="16" width="6" height="23" rx="1.5" fill="#B80008" />
          <path d="M8 38H40" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 25L20 18L27 21L37 10" stroke="#E50914" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 10H37V16" stroke="#E50914" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const whyFeatures = [
    {
      title: "PDF Notes",
      subtitle: "(Download Free)",
      icon: (
        <svg viewBox="0 0 44 44" width="40" height="40" fill="none">
          <path d="M11 6H26L34 14V37C34 38.6 32.6 40 31 40H11C9.4 40 8 38.6 8 37V9C8 7.4 9.4 6 11 6Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.6" />
          <path d="M26 6V14H34" fill="#FEE2E2" />
          <path d="M26 6L34 14H26V6Z" fill="#FCA5A5" />
          <line x1="13" y1="16" x2="22" y2="16" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
          <line x1="13" y1="20.5" x2="29" y2="20.5" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
          <rect x="5" y="24" width="24" height="11" rx="2.5" fill="#E50914" />
          <text x="17" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="900">PDF</text>
        </svg>
      ),
    },
    {
      title: "PYQ",
      subtitle: "(Last 10 Years)",
      icon: (
        <svg viewBox="0 0 44 44" width="40" height="40" fill="none">
          <rect x="9" y="8" width="26" height="30" rx="3.5" fill="#F97316" />
          <rect x="12.5" y="12" width="19" height="22" rx="1.8" fill="#FFFFFF" />
          <rect x="16.5" y="5" width="11" height="5" rx="2" fill="#B80008" />
          <path d="M15 18L17 20L20 16.5" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="18.5" x2="28.5" y2="18.5" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 24L17 26L20 22.5" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="24.5" x2="28.5" y2="24.5" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 30L17 32L20 28.5" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="30.5" x2="28.5" y2="30.5" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Model Papers",
      subtitle: "(with Solutions)",
      icon: (
        <svg viewBox="0 0 44 44" width="40" height="40" fill="none">
          {/* Bottom Book */}
          <path d="M7 26L23 19L37 26L21 34L7 26Z" fill="#991B1B" />
          <path d="M7 26V31L21 39L37 31V26L21 34L7 26Z" fill="#7F1D1D" />
          <path d="M21 34V39L37 31V26L21 34Z" fill="#F3F4F6" />
          {/* Top Book */}
          <path d="M7 17L23 10L37 17L21 25L7 17Z" fill="#E50914" />
          <path d="M7 17V22L21 30L37 22V17L21 25L7 17Z" fill="#B80008" />
          <path d="M21 25V30L37 22V17L21 25Z" fill="#FFFFFF" />
          {/* Yellow Bookmark */}
          <path d="M27 27V37L29.5 35L32 37V24.5L27 27Z" fill="#FBBF24" />
        </svg>
      ),
    },
    {
      title: "Important Questions",
      subtitle: "(High Weightage)",
      icon: (
        <svg viewBox="0 0 44 44" width="40" height="40" fill="none">
          <circle cx="21" cy="23" r="14" fill="#E50914" />
          <circle cx="21" cy="23" r="9.5" fill="#FFFFFF" />
          <circle cx="21" cy="23" r="5" fill="#E50914" />
          <circle cx="21" cy="23" r="2" fill="#FFFFFF" />
          <path d="M21 23L34 10" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M31 8L35 9L36 13L32 12L31 8Z" fill="#E50914" />
        </svg>
      ),
    },
    {
      title: "Offline Access",
      subtitle: "(Download & Study)",
      icon: (
        <svg viewBox="0 0 44 44" width="40" height="40" fill="none">
          <rect x="8" y="9" width="28" height="20" rx="2.5" fill="#DC2626" />
          <rect x="10.5" y="11.5" width="23" height="15" rx="1.2" fill="#FFFFFF" />
          <path d="M22 14V22M22 22L18.5 18.5M22 22L25.5 18.5" stroke="#E50914" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 31H39L36.5 35.5H7.5L5 31Z" fill="#1F2937" />
        </svg>
      ),
    },
    {
      title: "Mobile Responsive",
      subtitle: "(Study Anywhere)",
      icon: (
        <svg viewBox="0 0 44 44" width="40" height="40" fill="none">
          <rect x="12" y="5" width="20" height="34" rx="4" fill="#E50914" />
          <rect x="14.5" y="9" width="15" height="24" rx="1.5" fill="#FFFFFF" />
          <circle cx="22" cy="36" r="1.4" fill="#FFFFFF" />
          <path d="M22 15L15.5 18.5L22 22L28.5 18.5L22 15Z" fill="#E50914" />
          <path d="M18 20.5V23.5C18 24.8 19.8 25.8 22 25.8C24.2 25.8 26 24.8 26 23.5V20.5" stroke="#B80008" strokeWidth="1.6" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bbs-home">
      {/* =========================================================
          1. HERO SECTION + CHOOSE YOUR CLASS
         ========================================================= */}
      <section className="bbs-hero">
        <div className="bbs-hero-wave-left" aria-hidden="true" />

        <div className="bbs-hero-bg-shapes" aria-hidden="true">
          <div className="bbs-hero-shape-black" />
          <div className="bbs-hero-shape-red-main" />
          <div className="bbs-hero-shape-red-stripe" />
        </div>

        <img
          src="/images/bseb-building.jpg"
          alt=""
          aria-hidden="true"
          className="bbs-hero-building"
        />

        <div className="bbs-container">
          <div className="bbs-hero-inner">
            {/* TOP-LEFT: BADGE + HEADLINE */}
            <div className="bbs-hero-head">
              <div className="bbs-hero-badge">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="#E50914">
                  <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.2 9.95V16c0 2 2.78 3.5 6.2 3.5s6.2-1.5 6.2-3.5v-3.05L12 16.3l-6.2-3.35Z" />
                </svg>
                Bihar Board Students <span>के लिए</span>
              </div>

              <h1 className="bbs-hero-title">
                Bihar Board Exam
                <div className="bbs-hero-highlight-row">
                  <span className="bbs-hero-highlight">
                    <span>Preparation Made Easy</span>
                  </span>
                  <span className="bbs-hero-slashes" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </h1>
            </div>

            {/* BOTTOM-LEFT: DESCRIPTION + KRISHNA + 3 PILLS */}
            <div className="bbs-hero-meta">
              <p className="bbs-hero-desc">
                Class 10 &amp; 12 Bihar Board students ke liye Previous Year
                Questions, Model Papers, Important Questions aur Complete Study
                Resources — ab sab kuch ek hi jagah.
              </p>

              <div className="bbs-hero-credit">
                <span>
                  Created &amp; Managed by <strong>KRISHNA</strong>
                </span>
                <span className="bbs-verified-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="12" height="12" fill="currentColor">
                    <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 011.414-1.414L8.75 11.836l6.54-6.546a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>

              <div className="bbs-hero-pills">
                <div className="bbs-hero-pill">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="#E50914">
                    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
                  </svg>
                  <span>Free Study Material</span>
                </div>

                <div className="bbs-hero-pill">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="#E50914">
                    <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Zm-1.1 13.4-3.3-3.3 1.4-1.4 1.9 1.89 4.2-4.2 1.4 1.41-5.6 5.6Z" />
                  </svg>
                  <span>Bihar Board Focused</span>
                </div>

                <div className="bbs-hero-pill">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#E50914" strokeWidth="2.1">
                    <rect x="6" y="2" width="12" height="20" rx="2.5" />
                    <line x1="11" y1="18" x2="13" y2="18" />
                  </svg>
                  <span>Mobile Friendly</span>
                </div>
              </div>
            </div>

            {/* CENTER-BOTTOM: CHOOSE YOUR CLASS */}
            <div className="bbs-choose-panel" id="choose-class">
              <div className="bbs-choose-header">
                <div className="bbs-choose-title">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="#E50914">
                    <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.2 9.95V16c0 2 2.78 3.5 6.2 3.5s6.2-1.5 6.2-3.5v-3.05L12 16.3l-6.2-3.35Z" />
                  </svg>
                  <span>Choose Your Class</span>
                </div>
                <p>Apni class select karke Bihar Board preparation start karein.</p>
              </div>

              <div className="bbs-class-cards">
                {/* CLASS 10 CARD */}
                <div
                  className="bbs-class-card bbs-class-card--ten"
                  onClick={() => navigate("/class-10")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigate("/class-10");
                    }
                  }}
                >
                  <div className="bbs-class-card-left">
                    <div className="bbs-class-icon-box" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21V5.5Z" />
                        <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z" />
                      </svg>
                    </div>
                    <div className="bbs-class-info">
                      <h3>Class 10</h3>
                      <p>Matric (Bihar Board)</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="bbs-class-arrow-btn"
                    aria-label="Explore Class 10"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/class-10");
                    }}
                  >
                    →
                  </button>
                </div>

                {/* CLASS 12 CARD */}
                <div
                  className="bbs-class-card bbs-class-card--twelve"
                  onClick={() => navigate("/class-12")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      navigate("/class-12");
                    }
                  }}
                >
                  <div className="bbs-class-card-left">
                    <div className="bbs-class-icon-box" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
                        <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.2 9.95V16c0 2 2.78 3.5 6.2 3.5s6.2-1.5 6.2-3.5v-3.05L12 16.3l-6.2-3.35Z" />
                      </svg>
                    </div>
                    <div className="bbs-class-info">
                      <h3>Class 12</h3>
                      <p>Intermediate (Bihar Board)</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="bbs-class-arrow-btn"
                    aria-label="Explore Class 12"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/class-12");
                    }}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: STUDENT */}
            <div className="bbs-hero-right">
              <img
                src="/images/hero-student-red.png"
                alt="Bihar Board student holding textbook"
                className="bbs-hero-student-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. DARK STATISTICS BAR
         ========================================================= */}
      <section className="bbs-stats-section">
        <div className="bbs-container">
          <div className="bbs-stats-bar">
            <div className="bbs-stat-item">
              <div className="bbs-stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <path d="M8 14h2M14 14h2M8 18h2M14 18h2" stroke="#E50914" />
                </svg>
              </div>
              <div className="bbs-stat-text">
                <strong>10+ Years</strong>
                <span>Previous Year Questions</span>
              </div>
            </div>

            <div className="bbs-stat-item">
              <div className="bbs-stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 3 2 8 12 13 22 8 12 3" />
                  <polyline points="2 12.5 12 17.5 22 12.5" />
                  <polyline points="2 17 12 22 22 17" />
                </svg>
              </div>
              <div className="bbs-stat-text">
                <strong>5+ Model Papers</strong>
                <span>with Solutions</span>
              </div>
            </div>

            <div className="bbs-stat-item">
              <div className="bbs-stat-icon" style={{ color: "#E50914" }} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div className="bbs-stat-text">
                <strong>250+</strong>
                <span>Important Questions</span>
              </div>
            </div>

            <div className="bbs-stat-item">
              <div className="bbs-stat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="3.5" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a3.5 3.5 0 0 1 0 6.74" />
                </svg>
              </div>
              <div className="bbs-stat-text">
                <strong>10,000+</strong>
                <span>Students Learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. POPULAR SUBJECTS — CLASS 10 & CLASS 12
         ========================================================= */}
      <section className="bbs-subjects-wrapper" id="popular-subjects">
        <div className="bbs-container">
          <div className="bbs-subjects-panels">
            {/* CLASS 10 PANEL */}
            <div className="bbs-subject-panel">
              <div className="bbs-panel-header">
                <div className="bbs-panel-title">
                  <svg viewBox="0 0 28 28" width="24" height="24" fill="none">
                    <path d="M4 17L15 12L25 17L14 22.5L4 17Z" fill="#7F1D1D" />
                    <path d="M4 17V20L14 25.5L25 20V17L14 22.5L4 17Z" fill="#1F2937" />
                    <path d="M14 22.5V25.5L25 20V17L14 22.5Z" fill="#E5E7EB" />
                    <path d="M4 10L15 5L25 10L14 15.5L4 10Z" fill="#E50914" />
                    <path d="M4 10V13L14 18.5L25 13V10L14 15.5L4 10Z" fill="#B80008" />
                    <path d="M14 15.5V18.5L25 13V10L14 15.5Z" fill="#FFFFFF" />
                  </svg>
                  <span>
                    Popular Subjects — <span className="red">Class 10</span>
                  </span>
                </div>

                <button
                  type="button"
                  className="bbs-view-all"
                  onClick={() => navigate("/class-10")}
                >
                  View All →
                </button>
              </div>

              <div className="bbs-subject-grid">
                {class10Subjects.map((sub) => (
                  <div
                    key={sub.name}
                    className="bbs-subject-tile"
                    onClick={() => openSubject(sub.name)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openSubject(sub.name);
                      }
                    }}
                  >
                    <div className="bbs-subject-glyph">{sub.icon}</div>
                    <h3>{sub.name}</h3>
                  </div>
                ))}
              </div>
            </div>

            {/* CLASS 12 PANEL */}
            <div className="bbs-subject-panel">
              <div className="bbs-panel-header">
                <div className="bbs-panel-title">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="#E50914">
                    <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.2 9.95V16c0 2 2.78 3.5 6.2 3.5s6.2-1.5 6.2-3.5v-3.05L12 16.3l-6.2-3.35Z" />
                  </svg>
                  <span>
                    Popular Subjects — <span className="red">Class 12</span>
                  </span>
                </div>

                <button
                  type="button"
                  className="bbs-view-all"
                  onClick={() => navigate("/class-12")}
                >
                  View All →
                </button>
              </div>

              <div className="bbs-subject-grid">
                {class12Subjects.map((sub) => (
                  <div
                    key={sub.name}
                    className="bbs-subject-tile"
                    onClick={() => navigate(sub.path)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigate(sub.path);
                      }
                    }}
                  >
                    <div className="bbs-subject-glyph">{sub.icon}</div>
                    <h3>{sub.name}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. WHY CHOOSE BIHARBOARDSTUDY
         ========================================================= */}
      <section className="bbs-why-section">
        <div className="bbs-container">
          <div className="bbs-why-heading">
            <span className="bbs-why-line" aria-hidden="true" />
            <h2>
              Why Choose <span className="red-italic">BiharBoardStudy?</span>
            </h2>
            <span className="bbs-why-line" aria-hidden="true" />
          </div>

          <div className="bbs-why-grid">
            {whyFeatures.map((feat) => (
              <div key={feat.title} className="bbs-why-card">
                <div className="bbs-why-icon" aria-hidden="true">
                  {feat.icon}
                </div>
                <div className="bbs-why-text">
                  <strong>{feat.title}</strong>
                  <span>{feat.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. APJ ABDUL KALAM QUOTE BANNER
         ========================================================= */}
      <KalamQuoteBanner />
    </div>
  );
}

export default Home;
