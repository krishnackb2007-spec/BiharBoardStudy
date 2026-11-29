function DarkPrepTipBanner({
  badge = "SMART PREPARATION TIP",
  title = "Practice Previous Questions Regularly",
  description = "Previous year questions solve karne se exam pattern, important topics aur question style ko samajhne mein help milti hai.",
}) {
  return (
    <section className="bbs-tip-section">
      <div className="bbs-wrap">
        <div className="bbs-dark-tip-banner">
          <div className="bbs-dark-tip-visual" aria-hidden="true">
            <svg viewBox="0 0 116 74" width="112" height="72" fill="none">
              {/* Bottom Black Book */}
              <path d="M10 47L48 35L74 47L36 60L10 47Z" fill="#2A2A2A" />
              <path d="M10 47V54L36 67L74 54V47L36 60L10 47Z" fill="#181818" />
              <path d="M36 60V67L74 54V47L36 60Z" fill="#E5E5E5" />
              {/* Middle Charcoal Book */}
              <path d="M12 37L48 26L74 37L38 49L12 37Z" fill="#333333" />
              <path d="M12 37V43L38 55L74 43V37L38 49L12 37Z" fill="#1E1E1E" />
              <path d="M38 49V55L74 43V37L38 49Z" fill="#F3F4F6" />
              {/* Top Red Book */}
              <path d="M10 26L48 15L74 26L36 38L10 26Z" fill="#E60012" />
              <path d="M10 26V32L36 44L74 32V26L36 38L10 26Z" fill="#B5000B" />
              <path d="M36 38V44L74 32V26L36 38Z" fill="#FFFFFF" />
              {/* Glowing Lightbulb */}
              <circle cx="88" cy="24" r="18" fill="rgba(251, 191, 36, 0.2)" />
              <path d="M88 10C80.8 10 75 15.8 75 23C75 27.8 77.6 32 81.5 34.3V38.5H94.5V34.3C98.4 32 101 27.8 101 23C101 15.8 95.2 10 88 10Z" fill="#FBBF24" />
              <rect x="82.5" y="40" width="11" height="4.5" rx="2" fill="#D1D5DB" />
              <path d="M88 4V7M70 15L73 17M106 15L103 17M67 25H71M105 25H109" stroke="#FCD34D" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>

          <div className="bbs-dark-tip-content">
            <span className="bbs-tip-badge">{badge}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DarkPrepTipBanner;
