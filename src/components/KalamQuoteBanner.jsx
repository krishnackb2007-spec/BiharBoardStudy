function KalamQuoteBanner() {
  return (
    <section className="bbs-quote-section">
      <div className="bbs-wrap">
        <div className="bbs-quote-banner">
          <div className="bbs-quote-curve" aria-hidden="true" />

          <div className="bbs-quote-kalam-wrap">
            <img
              src="/images/kalam-portrait.png"
              alt="Dr. A. P. J. Abdul Kalam"
              className="bbs-quote-kalam-img"
            />
          </div>

          <div className="bbs-quote-center">
            <p>
              <span className="bbs-quote-mark-inline">“</span>
              Dream, dream, dream. Dreams transform into thoughts and thoughts
              result in action.
              <span className="bbs-quote-mark-inline">”</span>
            </p>

            <span className="bbs-quote-author">
              — Dr. A. P. J. Abdul Kalam
            </span>
          </div>

          <div className="bbs-quote-books-wrap">
            <img
              src="/images/books-red-black.jpg"
              alt="Study Textbooks"
              className="bbs-quote-books-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default KalamQuoteBanner;
