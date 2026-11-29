function SmartPrepSection() {
  const features = [
    {
      title: "PDF Notes",
      subtitle: "Download Free",
      icon: (
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">
          <path d="M11 6H26L34 14V37C34 38.6 32.6 40 31 40H11C9.4 40 8 38.6 8 37V9C8 7.4 9.4 6 11 6Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.6" />
          <path d="M26 6L34 14H26V6Z" fill="#FCA5A5" />
          <rect x="5" y="23" width="24" height="11" rx="2.5" fill="#E60012" />
          <text x="17" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="900">PDF</text>
        </svg>
      ),
    },
    {
      title: "PYQ",
      subtitle: "(Last 10 Years)",
      icon: (
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">
          <rect x="8" y="9" width="28" height="27" rx="4" fill="#FFFFFF" stroke="#E60012" strokeWidth="2.2" />
          <path d="M8 16H36" stroke="#E60012" strokeWidth="2.2" />
          <line x1="16" y1="6" x2="16" y2="11" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="28" y1="6" x2="28" y2="11" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
          <text x="22" y="29.5" textAnchor="middle" fill="#E60012" fontSize="8.5" fontWeight="900">PYQ</text>
        </svg>
      ),
    },
    {
      title: "Model Papers",
      subtitle: "with Solutions",
      icon: (
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">
          <path d="M7 26L23 19L37 26L21 34L7 26Z" fill="#111111" />
          <path d="M7 26V31L21 39L37 31V26L21 34L7 26Z" fill="#1B1B1B" />
          <path d="M21 34V39L37 31V26L21 34Z" fill="#E6E6E6" />
          <path d="M7 17L23 10L37 17L21 25L7 17Z" fill="#E60012" />
          <path d="M7 17V22L21 30L37 22V17L21 25L7 17Z" fill="#B5000B" />
          <path d="M21 25V30L37 22V17L21 25Z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      title: "Important Questions",
      subtitle: "(High Weightage)",
      icon: (
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">
          <circle cx="21" cy="23" r="13.5" fill="#E60012" />
          <circle cx="21" cy="23" r="9" fill="#FFFFFF" />
          <circle cx="21" cy="23" r="4.5" fill="#E60012" />
          <path d="M21 23L34 10" stroke="#111111" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Offline Access",
      subtitle: "Download & Study",
      icon: (
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">
          <path d="M32 29.5A7.5 7.5 0 0 0 30 15h-1.8A11 11 0 1 0 9 25.5" stroke="#E60012" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 19V30M22 30L17.5 25.5M22 30L26.5 25.5" stroke="#B5000B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Mobile Responsive",
      subtitle: "Study Anywhere",
      icon: (
        <svg viewBox="0 0 44 44" width="38" height="38" fill="none" aria-hidden="true">
          <rect x="12" y="5" width="20" height="34" rx="4" fill="#E60012" />
          <rect x="14.5" y="9" width="15" height="24" rx="1.5" fill="#FFFFFF" />
          <path d="M22 15L15.5 18.5L22 22L28.5 18.5L22 15Z" fill="#111111" />
          <circle cx="22" cy="36" r="1.4" fill="#FFFFFF" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bbs-smart-prep-section">
      <div className="bbs-wrap">
        <div className="bbs-smart-prep-head">
          <div className="bbs-smart-prep-pill-row">
            <span className="bbs-smart-prep-line" aria-hidden="true" />
            <span className="bbs-smart-prep-pill">SMART PREPARATION</span>
            <span className="bbs-smart-prep-line right" aria-hidden="true" />
          </div>
          <h2>
            Everything You Need To <em>Prepare Better</em>
          </h2>
        </div>

        <div className="bbs-smart-prep-grid">
          {features.map((feat) => (
            <div key={feat.title} className="bbs-smart-prep-card">
              <div className="bbs-smart-prep-icon">{feat.icon}</div>
              <strong>{feat.title}</strong>
              <span>{feat.subtitle}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SmartPrepSection;
