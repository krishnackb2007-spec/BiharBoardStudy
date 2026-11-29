import { useNavigate } from "react-router-dom";
import { SubjectIcon, UiIcon } from "../components/SubjectIcons";
import SubjectHeroVisual from "../components/SubjectHeroVisual";
import SmartPrepSection from "../components/SmartPrepSection";
import KalamQuoteBanner from "../components/KalamQuoteBanner";

function Class12() {
  const navigate = useNavigate();

  const streams = [
    {
      name: "Science",
      iconKey: "science",
      path: "/class-12/science",
      description:
        "Physics, Chemistry, Mathematics, Biology aur Science stream ke study resources.",
    },
    {
      name: "Commerce",
      iconKey: "accountancy",
      path: "/class-12/commerce",
      description:
        "Accountancy, Business Studies, Economics aur Commerce stream ke study resources.",
    },
    {
      name: "Arts",
      iconKey: "arts",
      path: "/class-12/arts",
      description:
        "History, Political Science, Geography aur Arts stream ke study resources.",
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
                onClick={() => navigate("/")}
              >
                ← Back to Home
              </button>

              <div>
                <span className="bbs-subhero-badge">
                  <UiIcon name="graduation" size={14} color="#FFFFFF" />
                  <span>BIHAR BOARD • CLASS 12 STREAMS</span>
                </span>
              </div>

              <h1 className="bbs-subhero-title">
                Choose Your{" "}
                <span className="bbs-red-underline">Stream</span>
              </h1>

              <p className="bbs-subhero-subtitle">
                Science, Commerce aur Arts students ke liye Bihar Board Class 12
                study resources ek hi jagah.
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

      {/* ================= STREAM CARDS ================= */}
      <section className="bbs-cards-section">
        <div className="bbs-wrap">
          <div className="bbs-accent-grid-3">
            {streams.map((stream) => (
              <div
                key={stream.name}
                className="bbs-accent-card"
                onClick={() => navigate(stream.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(stream.path);
                  }
                }}
              >
                <div className="bbs-accent-icon">
                  <SubjectIcon name={stream.iconKey} size={46} />
                </div>

                <div className="bbs-accent-body">
                  <span className="bbs-accent-label">CLASS 12 STREAM</span>
                  <h3>{stream.name}</h3>
                  <p>{stream.description}</p>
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

export default Class12;
