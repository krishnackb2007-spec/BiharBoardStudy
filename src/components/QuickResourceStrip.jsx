import { useNavigate } from "react-router-dom";
import { ResourceTypeIcon, UiIcon } from "./SubjectIcons";

function QuickResourceStrip({ basePath, subjectLabel }) {
  const navigate = useNavigate();

  const items = [
    {
      title: "Chapter Wise Notes",
      subtitle: `(${subjectLabel} Complete Notes)`,
      iconType: "notes",
      path: `${basePath}/pyq`,
    },
    {
      title: "PYQ Collection",
      subtitle: "(Last 10 Years)",
      iconType: "pyq",
      path: `${basePath}/pyq`,
    },
    {
      title: "Model Papers",
      subtitle: "(with Solutions)",
      iconType: "model-papers",
      path: `${basePath}/model-papers`,
    },
    {
      title: "Important Questions",
      subtitle: "(Objective + Subjective)",
      iconType: "objective",
      path: `${basePath}/objective`,
    },
  ];

  return (
    <section>
      <div className="bbs-wrap">
        <div className="bbs-quick-strip">
          {items.map((item) => (
            <div
              key={item.title}
              className="bbs-quick-pill"
              onClick={() => navigate(item.path)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate(item.path);
                }
              }}
            >
              <div className="bbs-quick-pill-left">
                <div className="bbs-quick-pill-icon">
                  <ResourceTypeIcon type={item.iconType} size={26} />
                </div>
                <div className="bbs-quick-pill-text">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </div>
              <span className="bbs-quick-pill-arrow" aria-hidden="true">
                <UiIcon name="arrowRight" size={14} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuickResourceStrip;
