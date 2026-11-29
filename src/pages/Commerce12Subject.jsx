import { useNavigate, useParams } from "react-router-dom";
import { ResourceTypeIcon, UiIcon } from "../components/SubjectIcons";
import SubjectHeroVisual from "../components/SubjectHeroVisual";
import DarkPrepTipBanner from "../components/DarkPrepTipBanner";
import QuickResourceStrip from "../components/QuickResourceStrip";

function Commerce12Subject() {
  const navigate = useNavigate();
  const { subject } = useParams();

  const subjectData = {
    accountancy: {
      hindi: "लेखांकन",
      english: "Accountancy",
      description:
        "Accounting concepts, financial statements और important exam questions की तैयारी करें।",
    },
    "business-studies": {
      hindi: "व्यवसाय अध्ययन",
      english: "Business Studies",
      description:
        "Business organization, management और important theoretical questions की तैयारी करें।",
    },
    economics: {
      hindi: "अर्थशास्त्र",
      english: "Economics",
      description:
        "Economics concepts, development और important exam questions की तैयारी करें।",
    },
  };

  const currentSubject = subjectData[subject] || subjectData.accountancy;

  const openResource = (type) => {
    navigate(`/class-12/commerce/${subject}/${type}`);
  };

  const resources = [
    {
      type: "pyq",
      title: "10 Years PYQ",
      subtitle: "Previous Year Questions",
      description: `${currentSubject.english} के पिछले 10 वर्षों के प्रश्न पत्र।`,
      count: "10",
      featured: true,
    },
    {
      type: "model-papers",
      title: "5 Model Papers",
      subtitle: "Practice Model Papers",
      description: `Exam practice के लिए 5 महत्वपूर्ण Model Papers।`,
      count: "5",
    },
    {
      type: "objective",
      title: "200 Objective",
      subtitle: "Important Objective Questions",
      description: `Important MCQ और Objective Questions का पूरा संग्रह।`,
      count: "200",
    },
    {
      type: "subjective",
      title: "50 Subjective",
      subtitle: "Important Subjective Questions",
      description: `Short और Long Answer के 50 महत्वपूर्ण प्रश्न।`,
      count: "50",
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
                onClick={() => navigate("/class-12/commerce")}
              >
                ← Back to Commerce
              </button>

              <div>
                <span className="bbs-subhero-badge">
                  <UiIcon name="graduation" size={14} color="#FFFFFF" />
                  <span>
                    Class 12 Commerce – {currentSubject.hindi}
                  </span>
                </span>
              </div>

              <h1 className="bbs-subhero-title">
                Prepare{" "}
                <span className="bbs-red-underline">
                  {currentSubject.english}
                </span>{" "}
                Better
              </h1>

              <p className="bbs-subhero-subtitle">
                {currentSubject.description}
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
                variant={subject || "accountancy"}
                label={currentSubject.english}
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
                key={resource.type}
                className={`bbs-res-card ${
                  resource.featured ? "is-featured" : ""
                }`}
                onClick={() => openResource(resource.type)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openResource(resource.type);
                  }
                }}
              >
                <div className="bbs-res-head">
                  <div className="bbs-res-head-left">
                    <div className="bbs-res-icon">
                      <ResourceTypeIcon type={resource.type} size={28} />
                    </div>
                    <div className="bbs-res-head-text">
                      <h3>{resource.title}</h3>
                      <span>{resource.subtitle}</span>
                    </div>
                  </div>

                  <span className="bbs-res-count">{resource.count}</span>
                </div>

                <p className="bbs-res-desc">{resource.description}</p>

                <button
                  type="button"
                  className="bbs-res-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    openResource(resource.type);
                  }}
                >
                  Open →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DarkPrepTipBanner description="पहले PYQ solve करें, फिर Model Papers की practice करें और Objective तथा Subjective Questions को regularly revise करें।" />

      <QuickResourceStrip
        basePath={`/class-12/commerce/${subject}`}
        subjectLabel={currentSubject.english}
      />
    </main>
  );
}

export default Commerce12Subject;
