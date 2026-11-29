import { useNavigate, useParams } from "react-router-dom";
import { ResourceTypeIcon, UiIcon } from "../components/SubjectIcons";
import SubjectHeroVisual from "../components/SubjectHeroVisual";
import DarkPrepTipBanner from "../components/DarkPrepTipBanner";
import QuickResourceStrip from "../components/QuickResourceStrip";

function Subject() {
  const { subject } = useParams();
  const navigate = useNavigate();

  const subjectKey = (subject || "").toLowerCase().trim().replace(/\s+/g, "-");

  const subjectData = {
    hindi: {
      name: "Hindi",
      description:
        "Hindi literature, grammar, writing aur Bihar Board exam preparation.",
    },
    english: {
      name: "English",
      description:
        "English literature, grammar, writing aur important exam questions.",
    },
    mathematics: {
      name: "Mathematics",
      description:
        "Algebra, geometry, trigonometry aur important mathematical concepts.",
    },
    science: {
      name: "Science",
      description:
        "Physics, Chemistry aur Biology ke important exam preparation resources.",
    },
    "social-science": {
      name: "Social Science",
      description:
        "History, Geography, Civics aur Economics ke important questions.",
    },
    sanskrit: {
      name: "Sanskrit",
      description:
        "Sanskrit grammar, literature aur Bihar Board important questions.",
    },
  };

  const currentSubject = subjectData[subjectKey] || {
    name: subject || "Subject",
    description: "Bihar Board Class 10 exam preparation resources.",
  };

  const resources = [
    {
      number: "10",
      title: "10 Years",
      subtitle: "Previous Year Questions",
      description:
        "2015 se 2024 tak ke Bihar Board previous year questions.",
      iconType: "pyq",
      path: `/class-10/${subject}/pyq`,
      featured: true,
    },
    {
      number: "5",
      title: "5 Model Papers",
      subtitle: "Exam Practice Papers",
      description: "Exam pattern ke according 5 important model papers.",
      iconType: "model-papers",
      path: `/class-10/${subject}/model-papers`,
    },
    {
      number: "200",
      title: "200 Objective",
      subtitle: "Most Important Questions",
      description:
        "Exam ke liye carefully selected 200 important objective questions.",
      iconType: "objective",
      path: `/class-10/${subject}/objective`,
    },
    {
      number: "50",
      title: "50 Subjective",
      subtitle: "Most Important Questions",
      description:
        "Short aur long answer ke 50 important subjective questions.",
      iconType: "subjective",
      path: `/class-10/${subject}/subjective`,
    },
  ];

  return (
    <main className="bbs-page">
      {/* ================= SUBJECT HERO ================= */}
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
                onClick={() => navigate("/class-10")}
              >
                ← Back to Class 10
              </button>

              <div>
                <span className="bbs-subhero-badge">
                  <UiIcon name="book" size={14} color="#FFFFFF" />
                  <span>Class 10 – {currentSubject.name}</span>
                </span>
              </div>

              <h1 className="bbs-subhero-title">
                Prepare{" "}
                <span className="bbs-red-underline">{currentSubject.name}</span>{" "}
                Better
              </h1>

              <p className="bbs-subhero-subtitle">
                Exam preparation ke liye sabhi important resources ek hi jagah
                par. {currentSubject.description}
              </p>

              <div className="bbs-subhero-pills">
                <div className="bbs-subhero-pill">
                  <UiIcon name="shield" size={14} color="#E60012" />
                  <span>Bihar Board Focused</span>
                </div>
                <div className="bbs-subhero-pill">
                  <UiIcon name="check" size={14} color="#E60012" />
                  <span>Chapter Wise Material</span>
                </div>
                <div className="bbs-subhero-pill">
                  <UiIcon name="book" size={14} color="#E60012" />
                  <span>Free &amp; Easy Access</span>
                </div>
              </div>
            </div>

            <div className="bbs-subhero-visual">
              <SubjectHeroVisual
                variant={subjectKey}
                label={currentSubject.name}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4 RESOURCE CARDS ================= */}
      <section className="bbs-cards-section">
        <div className="bbs-wrap">
          <div className="bbs-res-grid">
            {resources.map((resource) => (
              <div
                key={resource.title}
                className={`bbs-res-card ${
                  resource.featured ? "is-featured" : ""
                }`}
                onClick={() => navigate(resource.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(resource.path);
                  }
                }}
              >
                <div className="bbs-res-head">
                  <div className="bbs-res-head-left">
                    <div className="bbs-res-icon">
                      <ResourceTypeIcon type={resource.iconType} size={28} />
                    </div>
                    <div className="bbs-res-head-text">
                      <h3>{resource.title}</h3>
                      <span>{resource.subtitle}</span>
                    </div>
                  </div>

                  <span className="bbs-res-count">{resource.number}</span>
                </div>

                <p className="bbs-res-desc">{resource.description}</p>

                <button
                  type="button"
                  className="bbs-res-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(resource.path);
                  }}
                >
                  Explore →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DARK TIP BANNER ================= */}
      <DarkPrepTipBanner />

      {/* ================= BOTTOM QUICK STRIP ================= */}
      <QuickResourceStrip
        basePath={`/class-10/${subject}`}
        subjectLabel={currentSubject.name}
      />
    </main>
  );
}

export default Subject;
