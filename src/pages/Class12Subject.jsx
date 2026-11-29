import { useNavigate, useParams } from "react-router-dom";
import { ResourceTypeIcon, UiIcon } from "../components/SubjectIcons";
import SubjectHeroVisual from "../components/SubjectHeroVisual";
import DarkPrepTipBanner from "../components/DarkPrepTipBanner";
import QuickResourceStrip from "../components/QuickResourceStrip";

function Class12Subject() {
  const navigate = useNavigate();
  const { subject } = useParams();

  const subjectName = subject
    ? subject.charAt(0).toUpperCase() + subject.slice(1)
    : "Subject";

  const openResource = (type) => {
    navigate(`/class-12/science/${subject}/${type}`);
  };

  const resources = [
    {
      type: "pyq",
      number: "10",
      title: "10 Years",
      subtitle: "Previous Year Questions",
      description: `${subjectName} ke pichhle 10 saal ke Bihar Board question papers.`,
      featured: true,
    },
    {
      type: "model-papers",
      number: "5",
      title: "Model Papers",
      subtitle: "Practice Model Papers",
      description: `Latest Bihar Board pattern par based ${subjectName} model papers.`,
    },
    {
      type: "objective",
      number: "200",
      title: "Objective Questions",
      subtitle: "Most Important Questions",
      description: `High-weightage MCQ aur objective practice sets.`,
    },
    {
      type: "subjective",
      number: "50",
      title: "Subjective Questions",
      subtitle: "Most Important Questions",
      description: `Board exam ke liye short aur long subjective questions.`,
    },
  ];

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
                onClick={() => navigate("/class-12/science")}
              >
                ← Back to Science
              </button>

              <div>
                <span className="bbs-subhero-badge">
                  <UiIcon name="graduation" size={14} color="#FFFFFF" />
                  <span>Class 12 Science – {subjectName}</span>
                </span>
              </div>

              <h1 className="bbs-subhero-title">
                Prepare{" "}
                <span className="bbs-red-underline">{subjectName}</span> Better
              </h1>

              <p className="bbs-subhero-subtitle">
                Class 12 Bihar Board {subjectName} ke liye Previous Year
                Questions, Model Papers aur Important Questions — sab kuch ek
                jagah.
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
              <SubjectHeroVisual variant={subject} label={subjectName} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4 RESOURCE CARDS ================= */}
      <section className="bbs-cards-section">
        <div className="bbs-wrap">
          <div className="bbs-res-grid">
            {resources.map((res) => (
              <div
                key={res.type}
                className={`bbs-res-card ${res.featured ? "is-featured" : ""}`}
                onClick={() => openResource(res.type)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openResource(res.type);
                  }
                }}
              >
                <div className="bbs-res-head">
                  <div className="bbs-res-head-left">
                    <div className="bbs-res-icon">
                      <ResourceTypeIcon type={res.type} size={28} />
                    </div>
                    <div className="bbs-res-head-text">
                      <h3>{res.title}</h3>
                      <span>{res.subtitle}</span>
                    </div>
                  </div>

                  <span className="bbs-res-count">{res.number}</span>
                </div>

                <p className="bbs-res-desc">{res.description}</p>

                <button
                  type="button"
                  className="bbs-res-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openResource(res.type);
                  }}
                >
                  Explore →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DarkPrepTipBanner description="Pehle Previous Year Questions solve karein, phir Model Papers aur Important Questions se practice karein." />

      <QuickResourceStrip
        basePath={`/class-12/science/${subject}`}
        subjectLabel={subjectName}
      />
    </main>
  );
}

export default Class12Subject;
