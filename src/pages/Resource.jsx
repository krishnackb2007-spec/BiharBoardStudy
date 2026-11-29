import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { UiIcon } from "../components/SubjectIcons";
import SubjectHeroVisual from "../components/SubjectHeroVisual";
import DarkPrepTipBanner from "../components/DarkPrepTipBanner";
import QuickResourceStrip from "../components/QuickResourceStrip";
import "./Resource.css";

function Resource() {
  const { subject, type } = useParams();
  const navigate = useNavigate();

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [subjectName, setSubjectName] = useState("");

  // ==================================================
  // RESOURCE TYPES
  // ==================================================

  const resourceData = {
    pyq: {
      badge: "PREVIOUS YEAR QUESTIONS",
      title: "10 Years PYQ",
      description:
        "2015 se 2024 tak ke Bihar Board previous year question papers.",
      dbType: "10 Years PYQ",
    },

    "model-papers": {
      badge: "MODEL PAPERS",
      title: "5 Model Papers",
      description:
        "Bihar Board exam pattern ke according 5 important model papers.",
      dbType: "5 Model Papers",
    },

    objective: {
      badge: "OBJECTIVE QUESTIONS",
      title: "200 Objective Questions",
      description:
        "Exam preparation ke liye 200 carefully selected important objective questions.",
      dbType: "Objective Questions",
    },

    subjective: {
      badge: "SUBJECTIVE QUESTIONS",
      title: "50 Subjective Questions",
      description:
        "Bihar Board exam ke liye 50 important subjective questions with answers.",
      dbType: "Subjective Questions",
    },
  };

  const currentResource =
    resourceData[type] || resourceData.pyq;

  // ==================================================
  // LOAD RESOURCES
  // ==================================================
  // ==========================================
// DOWNLOAD PDF
// ==========================================
const downloadAPDF = (fileUrl, fileName) => {
  if (!fileUrl) return;

  const separator = fileUrl.includes("?") ? "&" : "?";

  const downloadUrl =
    `${fileUrl}${separator}download=${encodeURIComponent(
      `${fileName || "BiharBoardStudy"}.pdf`
    )}`;

  window.open(downloadUrl, "_blank");
};
  useEffect(() => {
    const loadResources = async () => {
      setLoading(true);
      setError("");
      setResources([]);

      try {
        // ------------------------------------------------
        // URL SUBJECT KO DATABASE SLUG ME CONVERT KARNA
        //
        // English       -> english
        // Mathematics   -> mathematics
        // Social Science -> social-science
        // ------------------------------------------------

        const subjectSlug = subject
          ? subject.trim().toLowerCase().replace(/\s+/g, "-")
          : "";

        // ------------------------------------------------
        // CLASS 10
        // ------------------------------------------------

        const {
          data: classData,
          error: classError,
        } = await supabase
          .from("classes")
          .select("id, name")
          .eq("name", "Class 10")
          .limit(1)
          .maybeSingle();

        if (classError) {
          throw classError;
        }

        if (!classData) {
          throw new Error("Class 10 database me nahi mila.");
        }

        // ------------------------------------------------
        // SUBJECT
        // ------------------------------------------------

        const {
          data: subjectData,
          error: subjectError,
        } = await supabase
          .from("subjects")
          .select("id, name, slug")
          .eq("class_id", classData.id)
          .eq("slug", subjectSlug)
          .limit(1)
          .maybeSingle();

        if (subjectError) {
          throw subjectError;
        }

        if (!subjectData) {
          throw new Error(
            `Subject "${subject}" database me nahi mila.`
          );
        }

        setSubjectName(subjectData.name);

        // ------------------------------------------------
        // RESOURCES / PDFS
        // ------------------------------------------------

        const {
          data: resourceList,
          error: resourceError,
        } = await supabase
          .from("resources")
          .select(
            "id, title, description, resource_type, file_url, created_at"
          )
          .eq("subject_id", subjectData.id)
          .eq(
            "resource_type",
            currentResource.dbType
          )
          .order("created_at", {
            ascending: false,
          });

        if (resourceError) {
          throw resourceError;
        }

        setResources(resourceList || []);
      } catch (err) {
        console.error(
          "Resource loading error:",
          err
        );

        setError(
          err?.message ||
            "Resources load nahi ho paaye."
        );
      } finally {
        setLoading(false);
      }
    };

    loadResources();
  }, [subject, type, currentResource.dbType]);

  // ==================================================
  // OPEN PDF
  // ==================================================

  const openPDF = (url) => {
    if (!url) {
      alert("PDF URL available nahi hai.");
      return;
    }

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // ==================================================
  // DOWNLOAD PDF
  // ==================================================

  const downloadPDF = (url, title) => {
    if (!url) {
      alert("PDF URL available nahi hai.");
      return;
    }

    const safeTitle =
      (title || "BiharBoardStudy-PDF")
        .replace(/[<>:"/\\|?*]+/g, "-")
        .trim();

    const link = document.createElement("a");

    link.href = url;
    link.download = `${safeTitle}.pdf`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ==================================================
  // BACK BUTTON
  // ==================================================

  const handleBack = () => {
    navigate(-1);
  };

  // ==================================================
  // LOADING
  // ==================================================

  if (loading) {
    return (
      <>
        <style>{`
          .bb-resource-loading {
            min-height: 100vh;
            background: var(--bbs-soft);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            color: var(--bbs-text);
            font-family: inherit;
          }

          .bb-resource-spinner {
            width: 42px;
            height: 42px;
            border: 4px solid var(--bbs-red-tint);
            border-top-color: #e50914;
            border-radius: 50%;
            animation: bbSpin 0.8s linear infinite;
            margin-bottom: 18px;
          }

          @keyframes bbSpin {
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>

        <div className="bb-resource-loading">
          <div className="bb-resource-spinner"></div>
          <h3>Loading Resources...</h3>
        </div>
      </>
    );
  }

  // ==================================================
  // MAIN PAGE
  // ==================================================

  return (
    <>
      <style>{`

        /* ============================================
           MAIN PAGE
        ============================================ */

        .bb-resource-page {
          min-height: 100vh;
          background: var(--bbs-soft);
          color: var(--bbs-text);
          font-family: inherit;
        }


        /* ============================================
           HERO
        ============================================ */

        .bb-resource-hero {
          min-height: 290px;
          padding: 36px 24px 52px;
          background: var(--bbs-white);
          border-bottom: 1px solid var(--bbs-border);

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          text-align: center;
          box-sizing: border-box;
        }


        /* ============================================
           TOP BUTTONS
        ============================================ */

        .bb-resource-top {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 26px;
        }

        .bb-resource-back {
          border: 1px solid var(--bbs-border);
          background: var(--bbs-card-bg);
          color: var(--bbs-text);

          padding: 11px 20px;

          border-radius: 12px;

          font-size: 13.5px;
          font-weight: 700;

          cursor: pointer;

          box-shadow: var(--bbs-shadow);

          transition: 0.2s ease;
        }

        .bb-resource-back:hover {
          transform: translateX(-2px);
          border-color: #e50914;
          color: #e50914;
        }

        .bb-resource-badge {
          display: inline-flex;
          align-items: center;

          padding: 9px 16px;

          border-radius: 999px;

          background: var(--bbs-red-tint);
          border: 1px solid var(--bbs-red-border);

          color: #e50914;

          font-size: 11.5px;
          font-weight: 800;

          letter-spacing: 0.6px;
        }


        /* ============================================
           TITLE
        ============================================ */

        .bb-resource-title {
          margin: 0;

          color: var(--bbs-text);

          font-size: clamp(32px, 4.6vw, 54px);

          font-weight: 900;

          line-height: 1.08;

          letter-spacing: -1.4px;
        }

        .bb-resource-description {
          margin: 14px 0 0;

          color: var(--bbs-text-secondary);

          font-size: 16px;

          line-height: 1.6;
        }


        /* ============================================
           CONTENT
        ============================================ */

        .bb-resource-content {
          max-width: 1240px;

          margin: 0 auto;

          padding: 34px 20px 60px;

          box-sizing: border-box;
        }


        /* ============================================
           PDF GRID
        ============================================ */

        .bb-resource-grid {
          display: grid;

          grid-template-columns:
            repeat(2, minmax(0, 1fr));

          gap: 20px;
        }


        /* ============================================
           PDF CARD
        ============================================ */

        .bb-resource-card {
          min-height: 150px;

          background: var(--bbs-card-bg);

          border: 1px solid var(--bbs-border);

          border-radius: 18px;

          padding: 24px 22px;

          display: flex;
          align-items: center;

          gap: 18px;

          box-sizing: border-box;

          box-shadow: var(--bbs-shadow);

          transition:
            transform 0.22s ease,
            box-shadow 0.22s ease,
            border-color 0.22s ease;
        }

        .bb-resource-card:hover {
          transform: translateY(-4px);

          border-color: #e50914;

          box-shadow: var(--bbs-shadow-hover);
        }


        /* ============================================
           NUMBER
        ============================================ */

        .bb-resource-number {
          width: 78px;
          height: 78px;

          flex-shrink: 0;

          border-radius: 16px;

          background: var(--bbs-red-tint);
          border: 1px solid var(--bbs-red-border);

          display: flex;
          align-items: center;
          justify-content: center;

          color: #e50914;

          font-size: 25px;
          font-weight: 900;
        }


        /* ============================================
           PDF INFORMATION
        ============================================ */

        .bb-resource-info {
          flex: 1;

          min-width: 0;
        }

        .bb-resource-info-badge {
          display: block;

          margin-bottom: 6px;

          color: #e50914;

          font-size: 11px;

          font-weight: 800;

          letter-spacing: 0.6px;
          text-transform: uppercase;
        }

        .bb-resource-info h3 {
          margin: 0;

          color: var(--bbs-text);

          font-size: 18px;

          font-weight: 850;

          line-height: 1.3;

          word-break: break-word;
        }

        .bb-resource-info p {
          margin: 6px 0 0;

          color: var(--bbs-text-secondary);

          font-size: 13px;

          line-height: 1.45;
        }


        /* ============================================
           BUTTONS
        ============================================ */

        .bb-resource-actions {
          display: flex;

          align-items: center;

          gap: 10px;

          flex-shrink: 0;
        }

        .bb-resource-view,
        .bb-resource-download {
          height: 42px;

          padding: 0 16px;

          border-radius: 10px;

          font-size: 13px;

          font-weight: 800;

          cursor: pointer;

          transition: 0.2s ease;

          white-space: nowrap;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }

        .bb-resource-view {
          border: none;

          background: linear-gradient(135deg, #e50914, #b80008);

          color: #ffffff;

          box-shadow: 0 8px 18px rgba(229, 9, 20, 0.22);
        }

        .bb-resource-view:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(229, 9, 20, 0.32);
        }

        .bb-resource-download {
          border: 1.5px solid var(--bbs-border);

          background: var(--bbs-card-bg);

          color: var(--bbs-text);
        }

        .bb-resource-download:hover {
          border-color: #e50914;
          color: #e50914;
          background: var(--bbs-red-tint);

          transform: translateY(-2px);
        }

        .bb-resource-view:disabled,
        .bb-resource-download:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }


        /* ============================================
           ERROR
        ============================================ */

        .bb-resource-error {
          max-width: 700px;

          margin: 30px auto;

          padding: 28px;

          text-align: center;

          background: var(--bbs-card-bg);

          border: 1px solid var(--bbs-red-border);

          border-radius: 18px;

          color: #e50914;
        }

        .bb-resource-error h3 {
          margin: 0 0 8px;
        }

        .bb-resource-error p {
          margin: 0 0 18px;

          color: var(--bbs-text-secondary);
        }

        .bb-resource-error button {
          border: none;

          background: linear-gradient(135deg, #e50914, #b80008);

          color: #ffffff;

          padding: 11px 20px;

          border-radius: 10px;

          font-weight: 800;

          cursor: pointer;
        }


        /* ============================================
           EMPTY
        ============================================ */

        .bb-resource-empty {
          max-width: 700px;

          margin: 40px auto;

          padding: 45px 25px;

          text-align: center;

          background: var(--bbs-card-bg);

          border-radius: 20px;

          border: 1px solid var(--bbs-border);

          box-shadow: var(--bbs-shadow);
        }

        .bb-resource-empty-icon {
          width: 68px;
          height: 68px;
          margin: 0 auto 14px;
          border-radius: 18px;
          background: var(--bbs-red-tint);
          border: 1px solid var(--bbs-red-border);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bb-resource-empty h3 {
          margin: 0 0 8px;

          color: var(--bbs-text);
        }

        .bb-resource-empty p {
          margin: 0;

          color: var(--bbs-text-secondary);
        }


        /* ============================================
           MOBILE
        ============================================ */

        @media (max-width: 950px) {

          .bb-resource-grid {
            grid-template-columns: 1fr;
          }

          .bb-resource-card {
            min-height: auto;
          }

        }


        @media (max-width: 650px) {

          .bb-resource-hero {
            min-height: 240px;
            padding: 28px 16px 38px;
          }

          .bb-resource-top {
            margin-bottom: 22px;
            flex-wrap: wrap;
          }

          .bb-resource-back {
            padding: 9px 15px;
          }

          .bb-resource-badge {
            padding: 8px 13px;
            font-size: 10.5px;
          }

          .bb-resource-title {
            font-size: 32px;
            letter-spacing: -0.8px;
          }

          .bb-resource-description {
            font-size: 14px;
          }

          .bb-resource-content {
            padding: 24px 14px 40px;
          }

          .bb-resource-card {
            padding: 18px;
            flex-wrap: wrap;
            gap: 14px;
          }

          .bb-resource-number {
            width: 58px;
            height: 58px;
            border-radius: 14px;
            font-size: 20px;
          }

          .bb-resource-info {
            width: calc(100% - 74px);
          }

          .bb-resource-info h3 {
            font-size: 16.5px;
          }

          .bb-resource-actions {
            width: 100%;
          }

          .bb-resource-view,
          .bb-resource-download {
            flex: 1;
            padding: 0 10px;
          }

        }

      `}</style>

      <main className="bbs-page bb-resource-page">
        {/* ==========================================
            MASTER RESOURCE HERO
        ========================================== */}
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
                  onClick={handleBack}
                >
                  ← Back to {subjectName || "Subject"}
                </button>

                <div>
                  <span className="bbs-subhero-badge">
                    <UiIcon name="book" size={14} color="#FFFFFF" />
                    <span>{currentResource.badge}</span>
                  </span>
                </div>

                <h1 className="bbs-subhero-title">
                  {subjectName}{" "}
                  <span className="bbs-red-underline">
                    {currentResource.title}
                  </span>
                </h1>

                <p className="bbs-subhero-subtitle">
                  {currentResource.description}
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
                  variant={subject}
                  label={subjectName || currentResource.title}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            PDF CONTENT
        ========================================== */}

        <section className="bb-resource-content">

          {/* ERROR */}

          {error && (
            <div className="bb-resource-error">

              <h3>
                Resources load nahi ho paaye
              </h3>

              <p>{error}</p>

              <button
                onClick={() =>
                  window.location.reload()
                }
              >
                Try Again
              </button>

            </div>
          )}


          {/* NO PDFs */}

          {!error && resources.length === 0 && (
            <div className="bb-resource-empty">

              <div className="bb-resource-empty-icon">
                <UiIcon name="folder" size={34} color="#E50914" />
              </div>

              <h3>
                Abhi PDF available nahi hai
              </h3>

              <p>
                {subjectName} ke{" "}
                {currentResource.title} abhi
                upload nahi kiye gaye hain.
              </p>

            </div>
          )}


          {/* PDF GRID */}

          {!error && resources.length > 0 && (
            <div className="bb-resource-grid">

              {resources.map((resource, index) => (

                <article
                  className="bb-resource-card"
                  key={resource.id}
                >

                  {/* NUMBER */}

                  <div className="bb-resource-number">
                    {index + 1}
                  </div>


                  {/* INFORMATION */}

                  <div className="bb-resource-info">

                    <span className="bb-resource-info-badge">
                      {resource.resource_type ||
                        currentResource.badge}
                    </span>

                    <h3>
                      {resource.title ||
                        "Previous Year Question Paper"}
                    </h3>

                    <p>
                      {resource.description ||
                        "set 1"}
                    </p>

                  </div>


                  {/* BUTTONS */}

                  <div className="bb-resource-actions">

                    <button
                      className="bb-resource-view"
                      onClick={() =>
                        openPDF(
                          resource.file_url
                        )
                      }
                      disabled={!resource.file_url}
                    >
                      View PDF →
                    </button>

<a
  className="bb-resource-download"
  href={
    resource.file_url
      ? `${resource.file_url}${
          resource.file_url.includes("?") ? "&" : "?"
        }download=${encodeURIComponent(
          `${resource.title || "BiharBoardStudy"}.pdf`
        )}`
      : "#"
  }
>
  Download
</a>  
                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

        <DarkPrepTipBanner />

        <QuickResourceStrip
          basePath={`/class-10/${subject}`}
          subjectLabel={subjectName || "Class 10"}
        />
      </main>
    </>
  );
}

export default Resource;