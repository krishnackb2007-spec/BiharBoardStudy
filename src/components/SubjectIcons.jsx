/* =========================================================
   BIHARBOARDSTUDY — UNIFIED SVG ICON SYSTEM
   Red (#E50914 / #B80008) + Black (#111111) + White (#FFFFFF)
   ========================================================= */

export function SubjectIcon({ name, size = 44 }) {
  const key = (name || "").toLowerCase().trim().replace(/\s+/g, "-");

  switch (key) {
    case "mathematics":
    case "math":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bbsMathRed" x1="8" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF2E3D" />
              <stop offset="55%" stopColor="#E60012" />
              <stop offset="100%" stopColor="#A5000B" />
            </linearGradient>
          </defs>
          {/* Top grip */}
          <rect x="22" y="5" width="4" height="5.5" rx="1.8" fill="#B5000B" />
          {/* Curved scale arc */}
          <path d="M12.5 29.5C15.8 32.8 19.7 34.4 24 34.4C28.3 34.4 32.2 32.8 35.5 29.5" stroke="#B5000B" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="24" y1="27" x2="24" y2="35.5" stroke="#B5000B" strokeWidth="2.2" strokeLinecap="round" />
          {/* Compass legs */}
          <path d="M21.5 14L12.2 40.5L15.6 38.2L23.5 16.5" fill="url(#bbsMathRed)" />
          <path d="M26.5 14L35.8 40.5L32.4 38.2L24.5 16.5" fill="#C2000E" />
          {/* Metal tips */}
          <path d="M12.2 40.5L10.8 43.2L14 40.2" fill="#222222" />
          <path d="M35.8 40.5L37.2 43.2L34 40.2" fill="#222222" />
          {/* Hinge ring */}
          <circle cx="24" cy="13.5" r="4.6" fill="url(#bbsMathRed)" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="24" cy="13.5" r="1.8" fill="#FFFFFF" />
        </svg>
      );

    case "science":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bbsFlaskLiq" x1="12" y1="24" x2="36" y2="41" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF3B47" />
              <stop offset="50%" stopColor="#E60012" />
              <stop offset="100%" stopColor="#99000A" />
            </linearGradient>
          </defs>
          {/* Rim */}
          <rect x="18" y="6.5" width="12" height="3.2" rx="1.6" fill="#B5000B" />
          {/* Glass body */}
          <path
            d="M20 9.5V18.5L10.5 36.2C9.2 38.6 10.9 41.5 13.7 41.5H34.3C37.1 41.5 38.8 38.6 37.5 36.2L28 18.5V9.5H20Z"
            fill="#FFFFFF"
            stroke="#A5000B"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Crimson liquid */}
          <path
            d="M15.8 26.5C18.5 25.2 21.5 27.6 24.4 26.5C27.2 25.4 30 25.5 32.2 26.5L36.2 34.8C37.2 37 35.6 39.8 33.1 39.8H14.9C12.4 39.8 10.8 37 11.8 34.8L15.8 26.5Z"
            fill="url(#bbsFlaskLiq)"
          />
          {/* Specular glass reflection & bubbles */}
          <path d="M16 30.5L14 35.2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <circle cx="25.5" cy="31.5" r="1.6" fill="#FFFFFF" opacity="0.85" />
          <circle cx="21.5" cy="34.8" r="1.2" fill="#FFFFFF" opacity="0.75" />
          <circle cx="24" cy="21" r="1.4" fill="#E60012" />
        </svg>
      );

    case "social-science":
    case "geography":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bbsGlobeRed" x1="14" y1="10" x2="34" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF3D47" />
              <stop offset="60%" stopColor="#E60012" />
              <stop offset="100%" stopColor="#99000A" />
            </linearGradient>
          </defs>
          {/* Base & Stand */}
          <path d="M15 41.5H33" stroke="#222222" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M24 36V41.5" stroke="#222222" strokeWidth="3" strokeLinecap="round" />
          <path d="M15 9.5C9.5 16 9.8 27.5 16.5 33.5C21.8 38.2 30.2 37.5 35.5 31" stroke="#333333" strokeWidth="2.8" strokeLinecap="round" />
          {/* Sphere */}
          <circle cx="24.5" cy="21" r="12.2" fill="#FFFFFF" stroke="url(#bbsGlobeRed)" strokeWidth="2.4" />
          {/* Bold red continents / meridian accent */}
          <path d="M24.5 8.8A12.2 12.2 0 0 1 36.7 21A12.2 12.2 0 0 1 24.5 33.2" stroke="url(#bbsGlobeRed)" strokeWidth="2" />
          <ellipse cx="24.5" cy="21" rx="5.8" ry="12" stroke="#E60012" strokeWidth="1.9" />
          <path d="M12.5 21H36.5M14.5 15H34.5M14.5 27H34.5" stroke="#E60012" strokeWidth="1.6" opacity="0.85" />
          <path d="M18 14C20.5 14 21 17 19.5 19.5C18 22 19.5 25.5 16.8 26.5C14.5 24 14.2 17.5 18 14Z" fill="#E60012" opacity="0.85" />
          <path d="M27.5 13C30.8 14 33 17.5 32.5 21.5C30 22 28 20.5 27.5 18.5C27 16.5 26 14.5 27.5 13Z" fill="#B5000B" opacity="0.85" />
        </svg>
      );

    case "hindi":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bbsOpenBookL" x1="6" y1="10" x2="24" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF2E3D" />
              <stop offset="100%" stopColor="#C8000E" />
            </linearGradient>
            <linearGradient id="bbsOpenBookR" x1="24" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D60010" />
              <stop offset="100%" stopColor="#99000A" />
            </linearGradient>
          </defs>
          {/* Red hardcover backs */}
          <path d="M5.5 12C11.5 9.8 18.5 10.8 24 14V38.5C18.5 35.5 11.5 34.8 5.5 36.8V12Z" fill="url(#bbsOpenBookL)" />
          <path d="M42.5 12C36.5 9.8 29.5 10.8 24 14V38.5C29.5 35.5 36.5 34.8 42.5 36.8V12Z" fill="url(#bbsOpenBookR)" />
          {/* Layered crisp white pages */}
          <path d="M8.5 13.8C13.5 12.2 19 13.2 23.2 15.8V34.8C19 32.6 13.5 32 8.5 33.4V13.8Z" fill="#FFFFFF" />
          <path d="M39.5 13.8C34.5 12.2 29 13.2 24.8 15.8V34.8C29 32.6 34.5 32 39.5 33.4V13.8Z" fill="#F9F9F9" />
          {/* Spine shadow & bookmark */}
          <path d="M23.2 15.8L24.8 15.8V34.8L23.2 34.8Z" fill="#E2E2E2" />
          <path d="M12 18.5H20M12 22.8H20M12 27.1H18.5" stroke="#E5E5E5" strokeWidth="2" strokeLinecap="round" />
          <path d="M28 18.5H36M28 22.8H36M28 27.1H34.5" stroke="#E5E5E5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "english":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bbsEngBook" x1="10" y1="8" x2="36" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF303E" />
              <stop offset="65%" stopColor="#E60012" />
              <stop offset="100%" stopColor="#A3000B" />
            </linearGradient>
          </defs>
          {/* Back cover / bottom edge */}
          <rect x="11" y="10" width="26" height="30" rx="3.2" fill="#8A0009" />
          {/* White page block */}
          <path d="M13 33.5H36.5V38.5C36.5 39.3 35.8 40 35 40H14C13.4 40 13 39.5 13 38.8V33.5Z" fill="#FFFFFF" />
          <line x1="15" y1="36.6" x2="35" y2="36.6" stroke="#E5E5E5" strokeWidth="1.2" />
          {/* Glossy front red cover */}
          <rect x="10.5" y="7.5" width="26.5" height="27.5" rx="3" fill="url(#bbsEngBook)" />
          <rect x="10.5" y="7.5" width="4.2" height="27.5" rx="2" fill="#B5000B" />
          {/* Crisp white serif Aa */}
          <text
            x="25.5"
            y="25.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="900"
            fontFamily="Georgia, serif"
          >
            Aa
          </text>
        </svg>
      );

    case "sanskrit":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bbsOmGrad" x1="12" y1="8" x2="36" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF2434" />
              <stop offset="55%" stopColor="#E60012" />
              <stop offset="100%" stopColor="#99000A" />
            </linearGradient>
          </defs>
          <text
            x="24"
            y="35.5"
            textAnchor="middle"
            fill="url(#bbsOmGrad)"
            fontSize="35"
            fontWeight="900"
            fontFamily="'Noto Sans Devanagari', 'Mangal', serif"
          >
            ॐ
          </text>
        </svg>
      );

    case "physics":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M13 13V24C13 30.1 17.9 35 24 35C30.1 35 35 30.1 35 24V13" stroke="#E50914" strokeWidth="7" strokeLinecap="butt" />
          <rect x="9.5" y="9" width="7" height="5" rx="1" fill="#111111" />
          <rect x="31.5" y="9" width="7" height="5" rx="1" fill="#111111" />
          <path d="M27 7L22 16H26L23 23L31 13H26.5L29.5 7H27Z" fill="#111111" stroke="#FFFFFF" strokeWidth="0.9" strokeLinejoin="round" />
        </svg>
      );

    case "chemistry":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <g transform="rotate(24 33 18)">
            <rect x="30" y="7" width="6" height="22" rx="3" fill="#FCA5A5" stroke="#B80008" strokeWidth="1.5" />
          </g>
          <path d="M19 9H27" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M20 9V17L11.5 34.5C10.5 36.6 12 39 14.3 39H31.7C34 39 35.5 36.6 34.5 34.5L26 17V9" fill="#FFFFFF" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14.8 28.5L12.3 34.2C11.8 35.6 12.8 37.2 14.4 37.2H31.6C33.2 37.2 34.2 35.6 33.7 34.2L31.2 28.5H14.8Z" fill="#E50914" />
          <circle cx="21" cy="32.5" r="1.4" fill="#FFFFFF" />
          <circle cx="26" cy="34" r="1" fill="#FFFFFF" />
          <circle cx="23" cy="24" r="1.3" fill="#E50914" />
        </svg>
      );

    case "biology":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M24 18C18 16 14 11 14 6C19 6 23 9 24 18Z" fill="#E50914" />
          <path d="M24 18C30 16 34 11 34 6C29 6 25 9 24 18Z" fill="#B80008" />
          <path d="M18 19C18 24 30 25 30 30C30 35 18 36 18 41" stroke="#E50914" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 19C30 24 18 25 18 30C18 35 30 36 30 41" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
          <line x1="19" y1="22" x2="29" y2="22" stroke="#666666" strokeWidth="1.8" />
          <line x1="19" y1="30" x2="29" y2="30" stroke="#666666" strokeWidth="1.8" />
          <line x1="19" y1="38" x2="29" y2="38" stroke="#666666" strokeWidth="1.8" />
        </svg>
      );

    case "accountancy":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <rect x="22" y="10" width="18" height="27" rx="3" fill="#111111" />
          <rect x="25" y="13" width="12" height="5" rx="1" fill="#FCA5A5" />
          <circle cx="26.5" cy="22.5" r="1.4" fill="#FFFFFF" />
          <circle cx="31" cy="22.5" r="1.4" fill="#FFFFFF" />
          <circle cx="35.5" cy="22.5" r="1.4" fill="#E50914" />
          <circle cx="26.5" cy="27.5" r="1.4" fill="#FFFFFF" />
          <circle cx="31" cy="27.5" r="1.4" fill="#FFFFFF" />
          <circle cx="35.5" cy="27.5" r="1.4" fill="#E50914" />
          <rect x="25" y="31.5" width="7" height="2.6" rx="1" fill="#FFFFFF" />
          <circle cx="35.5" cy="32.8" r="1.4" fill="#E50914" />
          <ellipse cx="16" cy="36" rx="7" ry="2.8" fill="#B80008" />
          <ellipse cx="16" cy="32.5" rx="7" ry="2.8" fill="#E50914" />
          <ellipse cx="16" cy="29" rx="7" ry="2.8" fill="#EF4444" />
        </svg>
      );

    case "business-studies":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <rect x="9" y="29" width="6" height="10" rx="1.5" fill="#FCA5A5" />
          <rect x="18" y="23" width="6" height="16" rx="1.5" fill="#E50914" />
          <rect x="27" y="16" width="6" height="23" rx="1.5" fill="#B80008" />
          <path d="M8 38H40" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 25L20 18L27 21L37 10" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M31 10H37V16" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "economics":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M8 36V12M8 36H40" stroke="#111111" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 30L20 21L27 25L37 13" stroke="#E50914" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="21" r="2.5" fill="#111111" />
          <circle cx="27" cy="25" r="2.5" fill="#111111" />
          <circle cx="37" cy="13" r="3" fill="#E50914" />
        </svg>
      );

    case "history":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M24 8L8 16H40L24 8Z" fill="#E50914" />
          <rect x="10" y="16" width="28" height="3" fill="#111111" />
          <rect x="13" y="19" width="4" height="15" fill="#E50914" />
          <rect x="22" y="19" width="4" height="15" fill="#E50914" />
          <rect x="31" y="19" width="4" height="15" fill="#E50914" />
          <rect x="8" y="34" width="32" height="5" rx="1.5" fill="#111111" />
        </svg>
      );

    case "political-science":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M24 9V38M15 38H33M11 16H37" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M11 16L7 26H15L11 16Z" fill="#E50914" />
          <path d="M37 16L33 26H41L37 16Z" fill="#E50914" />
          <circle cx="24" cy="9" r="2.5" fill="#E50914" />
        </svg>
      );

    case "sociology":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <circle cx="18" cy="16" r="5" fill="#E50914" />
          <circle cx="31" cy="18" r="4" fill="#111111" />
          <path d="M9 36C9 30 13 26 18 26C23 26 27 30 27 36" fill="#E50914" />
          <path d="M25 36C25 31 28 27.5 32 27.5C36 27.5 39 31 39 36" fill="#111111" />
        </svg>
      );

    case "psychology":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M24 10C17 10 12 15 12 21.5C12 26 14.5 29.5 18 31.5V37H30V31.5C33.5 29.5 36 26 36 21.5C36 15 31 10 24 10Z" fill="#FEE2E2" stroke="#E50914" strokeWidth="2.4" />
          <path d="M24 13V30M18 19C20 19 21 21 24 21M30 23C28 23 27 25 24 25" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "philosophy":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M24 8C17.4 8 12 13.4 12 20C12 24.4 14.4 28.2 18 30.3V34H30V30.3C33.6 28.2 36 24.4 36 20C36 13.4 30.6 8 24 8Z" fill="#E50914" />
          <rect x="19" y="36" width="10" height="3.5" rx="1.5" fill="#111111" />
          <path d="M24 14V25M19.5 19.5H28.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "home-science":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M8 23L24 10L40 23" stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 21V37H35V21" fill="#FEE2E2" stroke="#E50914" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="20" y="26" width="8" height="11" rx="1" fill="#E50914" />
        </svg>
      );

    case "arts":
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M24 8C15.2 8 8 15 8 23.5C8 31 13.5 36 20 36C22.2 36 23.5 34.4 23.5 32.6C23.5 31.3 22.8 30.2 22.8 29C22.8 27.6 24 26.5 25.5 26.5H29C35 26.5 40 22 40 16.5C40 11.4 32.8 8 24 8Z" fill="#FEE2E2" stroke="#E50914" strokeWidth="2.4" />
          <circle cx="16" cy="20" r="2.2" fill="#E50914" />
          <circle cx="22" cy="15" r="2.2" fill="#111111" />
          <circle cx="30" cy="16" r="2.2" fill="#E50914" />
          <circle cx="33" cy="22" r="2" fill="#111111" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M9 12H23C25.2 12 27 13.8 27 16V37C25 35.5 22.5 35 20 35H9V12Z" fill="#E50914" />
          <path d="M39 12H25C22.8 12 21 13.8 21 16V37C23 35.5 25.5 35 28 35H39V12Z" fill="#111111" />
        </svg>
      );
  }
}

export function ResourceTypeIcon({ type, size = 34 }) {
  const key = (type || "").toLowerCase().trim();

  switch (key) {
    case "pyq":
      return (
        <svg viewBox="0 0 44 44" width={size} height={size} fill="none" aria-hidden="true">
          <rect x="9" y="8" width="26" height="30" rx="3.5" fill="#E50914" />
          <rect x="12.5" y="12" width="19" height="22" rx="1.8" fill="#FFFFFF" />
          <rect x="16.5" y="5" width="11" height="5" rx="2" fill="#111111" />
          <path d="M15 18L17 20L20 16.5" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="18.5" x2="28.5" y2="18.5" stroke="#666666" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 24L17 26L20 22.5" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="24.5" x2="28.5" y2="24.5" stroke="#666666" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 30L17 32L20 28.5" stroke="#E50914" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="22" y1="30.5" x2="28.5" y2="30.5" stroke="#666666" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "model-papers":
      return (
        <svg viewBox="0 0 44 44" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M7 26L23 19L37 26L21 34L7 26Z" fill="#111111" />
          <path d="M7 26V31L21 39L37 31V26L21 34L7 26Z" fill="#171717" />
          <path d="M21 34V39L37 31V26L21 34Z" fill="#E5E5E5" />
          <path d="M7 17L23 10L37 17L21 25L7 17Z" fill="#E50914" />
          <path d="M7 17V22L21 30L37 22V17L21 25L7 17Z" fill="#B80008" />
          <path d="M21 25V30L37 22V17L21 25Z" fill="#FFFFFF" />
        </svg>
      );

    case "objective":
      return (
        <svg viewBox="0 0 44 44" width={size} height={size} fill="none" aria-hidden="true">
          <circle cx="21" cy="23" r="14" fill="#E50914" />
          <circle cx="21" cy="23" r="9.5" fill="#FFFFFF" />
          <circle cx="21" cy="23" r="5" fill="#E50914" />
          <circle cx="21" cy="23" r="2" fill="#FFFFFF" />
          <path d="M21 23L34 10" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M31 8L35 9L36 13L32 12L31 8Z" fill="#111111" />
        </svg>
      );

    case "subjective":
      return (
        <svg viewBox="0 0 44 44" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M11 8H28L34 14V36H11V8Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2" strokeLinejoin="round" />
          <line x1="15" y1="16" x2="26" y2="16" stroke="#666666" strokeWidth="2" strokeLinecap="round" />
          <line x1="15" y1="22" x2="29" y2="22" stroke="#666666" strokeWidth="2" strokeLinecap="round" />
          <line x1="15" y1="28" x2="24" y2="28" stroke="#666666" strokeWidth="2" strokeLinecap="round" />
          <path d="M25 32L35 22L38 25L28 35L24 36L25 32Z" fill="#E50914" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 44 44" width={size} height={size} fill="none" aria-hidden="true">
          <path d="M11 6H26L34 14V37C34 38.6 32.6 40 31 40H11C9.4 40 8 38.6 8 37V9C8 7.4 9.4 6 11 6Z" fill="#FFFFFF" stroke="#E50914" strokeWidth="2" />
          <rect x="6" y="24" width="22" height="10" rx="2.5" fill="#E50914" />
          <text x="17" y="31.5" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="900">PDF</text>
        </svg>
      );
  }
}

export function UiIcon({ name, size = 18, color = "currentColor" }) {
  switch (name) {
    case "graduation":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
          <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.2 9.95V16c0 2 2.78 3.5 6.2 3.5s6.2-1.5 6.2-3.5v-3.05L12 16.3l-6.2-3.35Z" />
        </svg>
      );
    case "lightbulb":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.74V16a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1.26A7 7 0 0 0 12 2Z" />
        </svg>
      );
    case "folder":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21V5.5Z" />
          <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "lock":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "user":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "eye":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "eyeOff":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "alert":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case "arrowRight":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    default:
      return null;
  }
}
