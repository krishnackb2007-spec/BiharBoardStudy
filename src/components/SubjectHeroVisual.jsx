const SUBJECT_COVER_LABELS = {
  hindi: ["हिन्दी"],
  english: ["English"],
  mathematics: ["Mathematics"],
  math: ["Mathematics"],
  science: ["Science"],
  "social-science": ["Social", "Science"],
  sanskrit: ["Sanskrit"],
  physics: ["Physics"],
  chemistry: ["Chemistry"],
  biology: ["Biology"],
  accountancy: ["Accountancy"],
  "business-studies": ["Business", "Studies"],
  economics: ["Economics"],
  history: ["History"],
  geography: ["Geography"],
  "political-science": ["Political", "Science"],
  sociology: ["Sociology"],
  psychology: ["Psychology"],
  philosophy: ["Philosophy"],
  "home-science": ["Home", "Science"],
};

function getCoverLines(variantKey, label) {
  if (SUBJECT_COVER_LABELS[variantKey]) {
    return SUBJECT_COVER_LABELS[variantKey];
  }

  const raw = (label || variantKey || "Study")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!raw) return ["Study"];

  const words = raw.split(" ");
  if (words.length >= 2 && raw.length > 10) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }

  return [raw];
}

function SubjectHeroVisual({ variant = "class10", label, alt }) {
  const key = (variant || "").toLowerCase().trim().replace(/\s+/g, "-");

  const isClassPage =
    key === "class10" ||
    key === "class12" ||
    key === "class-collection";

  if (isClassPage) {
    return (
      <img
        src="/images/books-cap-pencils.png"
        alt={alt || "Bihar Board Study Books and Graduation Cap"}
        className="bbs-hero-cap-img"
      />
    );
  }

  const lines = getCoverLines(key, label);
  const longestLen = Math.max(...lines.map((line) => line.length));
  const isHindiScript = lines.some((line) => /[\u0900-\u097F]/.test(line));

  let fontSize = 84;
  if (lines.length > 1) {
    fontSize = longestLen >= 9 ? 56 : 64;
  } else if (isHindiScript) {
    fontSize = 114;
  } else if (longestLen >= 11) {
    fontSize = 56;
  } else if (longestLen >= 8) {
    fontSize = 68;
  }

  const displayName = lines.join(" ");

  return (
    <div className="bbs-subject-visual-box">
      <img
        src="/images/hindi-quill-books.png"
        alt={alt || `${displayName} Book and Quill`}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          filter: "drop-shadow(0 18px 26px rgba(17, 17, 17, 0.2))",
        }}
      />

      <svg
        viewBox="0 0 1200 896"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <defs>
          <filter id="bbsBookCoverShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow
              dx="2"
              dy="4"
              stdDeviation="3"
              floodColor="#6E0006"
              floodOpacity="0.62"
            />
          </filter>
        </defs>

        <g
          transform="translate(498, 396) rotate(11) skewX(-26) scale(1, 0.8)"
          filter="url(#bbsBookCoverShadow)"
        >
          {lines.length === 1 ? (
            <text
              x="0"
              y={isHindiScript ? "32" : "24"}
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity="0.98"
              stroke="#990008"
              strokeWidth="2"
              paintOrder="stroke"
              fontSize={fontSize}
              fontWeight="900"
              fontFamily={
                isHindiScript
                  ? "'Noto Sans Devanagari', 'Mangal', 'Kohinoor Devanagari', sans-serif"
                  : "'Poppins', 'Inter', system-ui, sans-serif"
              }
              letterSpacing={isHindiScript ? "0.5" : "-0.4"}
            >
              {lines[0]}
            </text>
          ) : (
            <text
              x="0"
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity="0.98"
              stroke="#990008"
              strokeWidth="1.8"
              paintOrder="stroke"
              fontSize={fontSize}
              fontWeight="900"
              fontFamily="'Poppins', 'Inter', system-ui, sans-serif"
              letterSpacing="-0.4"
            >
              <tspan x="0" y="-10">
                {lines[0]}
              </tspan>
              <tspan x="0" y={fontSize - 2}>
                {lines[1]}
              </tspan>
            </text>
          )}
        </g>
      </svg>
    </div>
  );
}

export default SubjectHeroVisual;
