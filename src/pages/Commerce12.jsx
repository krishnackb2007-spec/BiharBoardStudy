import { useNavigate } from "react-router-dom";
import { SubjectIcon, UiIcon } from "../components/SubjectIcons";
import SubjectHeroVisual from "../components/SubjectHeroVisual";
import SmartPrepSection from "../components/SmartPrepSection";
import KalamQuoteBanner from "../components/KalamQuoteBanner";

function Commerce12() {
  const navigate = useNavigate();

  const subjects = [
    {
      nameHindi: "लेखांकन",
      nameEnglish: "Accountancy",
      description: "Accounting & Financial Statements",
      slug: "accountancy",
    },
    {
      nameHindi: "व्यवसाय अध्ययन",
      nameEnglish: "Business Studies",
      description: "Business Management & Organization",
      slug: "business-studies",
    },
    {
      nameHindi: "अर्थशास्त्र",
      nameEnglish: "Economics",
      description: "Economics & Development",
      slug: "economics",
    },
  ];

  const openSubject = (slug) => {
    navigate(`/class-12/commerce/${slug}`);
  };

  return (
    <main className="bbs-page">
      {/* ================= HERO ================= */}
      <section className="bbs-subhero">
        <div className="bbs-subhero-curve-left" aria-hidden="true" />
        <div className="bbs-subhero-curve-right" aria-hidden="true" />
        <img
          src="/images/bseb-building.jpg"
          alt=""
          aria-hidden="true"
          className="bbs-subhero-building"
        />

        <div className="bbs-wrap">
          <div className="bbs-subhero-grid">
            <div>
              <button
                type="button"
                className="bbs-back-pill"
                onClick={() => navigate("/class-12")}
              >
                ← Back to Class 12
              </button>

              <div>
                <span className="bbs-subhero-badge">
                  <UiIcon name="graduation" size={14} color="#FFFFFF" />
                  <span>CLASS 12 • COMMERCE SUBJECTS</span>
                </span>
              </div>

              <h1 className="bbs-subhero-title">
                Choose Your{" "}
                <span className="bbs-red-underline">Subject</span>
              </h1>

              <p className="bbs-subhero-subtitle">
                Apna Commerce subject select karo aur complete exam preparation
                resources access karo.
              </p>
            </div>

            <div className="bbs-subhero-visual">
              <SubjectHeroVisual variant="class12" />
            </div>
          </div>

          <div className="bbs-book-divider" aria-hidden="true">
            <span />
            <UiIcon name="book" size={22} color="#E60012" />
            <span />
          </div>
        </div>
      </section>

      {/* ================= SUBJECT CARDS ================= */}
      <section className="bbs-cards-section">
        <div className="bbs-wrap">
          <div className="bbs-accent-grid-3">
            {subjects.map((subject) => (
              <div
                key={subject.slug}
                className="bbs-accent-card"
                onClick={() => openSubject(subject.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openSubject(subject.slug);
                  }
                }}
              >
                <div className="bbs-accent-icon">
                  <SubjectIcon name={subject.slug} size={46} />
                </div>

                <div className="bbs-accent-body">
                  <h3>{subject.nameEnglish}</h3>
                  <h4>{subject.nameHindi}</h4>
                  <p>{subject.description}</p>
                </div>

                <div className="bbs-accent-arrow" aria-hidden="true">
                  <UiIcon name="arrowRight" size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SmartPrepSection />

      <KalamQuoteBanner />
    </main>
  );
}

export default Commerce12;
