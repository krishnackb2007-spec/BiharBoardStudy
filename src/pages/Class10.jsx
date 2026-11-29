import { useNavigate } from "react-router-dom";
import { SubjectIcon, UiIcon } from "../components/SubjectIcons";
import SubjectHeroVisual from "../components/SubjectHeroVisual";
import SmartPrepSection from "../components/SmartPrepSection";
import KalamQuoteBanner from "../components/KalamQuoteBanner";

function Class10() {
  const navigate = useNavigate();

  const subjects = [
    {
      name: "Hindi",
      slug: "hindi",
      description: "Hindi literature, grammar & writing",
    },
    {
      name: "English",
      slug: "english",
      description: "English literature, grammar & writing",
    },
    {
      name: "Mathematics",
      slug: "mathematics",
      description: "Algebra, geometry & important formulas",
    },
    {
      name: "Science",
      slug: "science",
      description: "Physics, Chemistry & Biology",
    },
    {
      name: "Social Science",
      slug: "social-science",
      description: "History, Geography, Civics & Economics",
    },
    {
      name: "Sanskrit",
      slug: "sanskrit",
      description: "Sanskrit grammar & literature",
    },
  ];

  const openSubject = (subject) => {
    navigate(`/class-10/${subject.toLowerCase().replace(/\s+/g, "-")}`);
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
              <div className="bbs-subhero-badge">
                <UiIcon name="graduation" size={14} color="#FFFFFF" />
                <span>CLASS 10 SUBJECTS</span>
              </div>

              <h1 className="bbs-subhero-title">
                Choose Your{" "}
                <span className="bbs-red-underline">Subject</span>
              </h1>

              <p className="bbs-subhero-subtitle">
                Apne subject ko select karo aur complete exam preparation
                resources access karo.
              </p>
            </div>

            <div className="bbs-subhero-visual">
              <SubjectHeroVisual variant="class10" />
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
      <section className="bbs-cards-section" id="subjects">
        <div className="bbs-wrap">
          <div className="bbs-accent-grid-3">
            {subjects.map((subject) => (
              <div
                key={subject.name}
                className="bbs-accent-card"
                onClick={() => openSubject(subject.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openSubject(subject.name);
                  }
                }}
              >
                <div className="bbs-accent-icon">
                  <SubjectIcon name={subject.slug} size={46} />
                </div>

                <div className="bbs-accent-body">
                  <h3>{subject.name}</h3>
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

      {/* ================= SMART PREPARATION ================= */}
      <SmartPrepSection />

      {/* ================= APJ ABDUL KALAM QUOTE ================= */}
      <KalamQuoteBanner />
    </main>
  );
}

export default Class10;
