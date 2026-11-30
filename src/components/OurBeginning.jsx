import "./OurBeginning.css";

const FLOATING_ACCENTS = [
  { id: 1, symbol: "♡", left: "6%", top: "10%", size: "42px", delay: "0s", duration: "6.4s" },
  { id: 2, symbol: "✧", left: "91%", top: "14%", size: "24px", delay: "1.1s", duration: "5.2s" },
  { id: 3, symbol: "♥", left: "89%", top: "48%", size: "20px", delay: "1.8s", duration: "5.8s" },
  { id: 4, symbol: "♡", left: "5%", top: "58%", size: "50px", delay: "0.8s", duration: "6.8s" },
  { id: 5, symbol: "✧", left: "12%", top: "86%", size: "22px", delay: "1.5s", duration: "5.4s" },
  { id: 6, symbol: "♡", left: "87%", top: "84%", size: "38px", delay: "0.4s", duration: "6.2s" },
];

const TIMELINE_SECTIONS = [
  {
    number: "01",
    title: "The Beginning",
    text: "Every story has a beginning, and ours will always be one of my favourite memories where this photo shows it converted from sai amma to Niveditha...",
    photo: "/images/beginning/beginning.jpg",
    photoAlt: "Holding hands together at the beginning of our story",
    objectPosition: "center 48%",
    caption: "Sai amma to Niveditha♡",
  },
  {
    number: "02",
    title: "Getting Closer",
    text: "Slowly, the conversations became longer, the smiles became bigger, and the moments became more special.",
    photo: "/images/beginning/getting-closer.jpg",
    photoAlt: "Both of us smiling in a mirror selfie together",
    objectPosition: "62% 35%",
    caption: "Nee IQOO Phone Konnapudu Dhigina Photo Aarojey first mirror Photo...",
  },
  {
    number: "03",
    title: "A Beautiful Journey",
    text: "And somewhere along the way, you became one of the most important parts of my world.",
    photo: "/images/beginning/beautiful-journey.jpg",
    photoAlt: "Both of us smiling while making a heart together with our hands",
    objectPosition: "center 55%",
    caption: "My favourite part of every day perfect ga capture ayyindhi this is one of my Favourite Photo ♥",
  },
];

function OurBeginning({ onContinue, onBack }) {
  return (
    <section
      className="beginning-screen"
      aria-labelledby="beginning-heading"
    >
      {/* Subtle floating hearts & decorative sparkles */}
      <div className="beginning-ambience" aria-hidden="true">
        {FLOATING_ACCENTS.map((item) => (
          <span
            key={item.id}
            className="beginning-float-accent"
            style={{
              left: item.left,
              top: item.top,
              fontSize: item.size,
              "--float-delay": item.delay,
              "--float-duration": item.duration,
            }}
          >
            {item.symbol}
          </span>
        ))}
      </div>

      <div className="beginning-container">
        <header className="beginning-header beginning-reveal">
          <p className="beginning-eyebrow">
            EVERY BEAUTIFUL STORY HAS A BEGINNING
          </p>

          <h1 id="beginning-heading" className="beginning-heading">
            Where It All Began
          </h1>

          <p className="beginning-subtitle">
            Little did I know that one person would become such a beautiful part
            of my life.
          </p>
        </header>

        {/* Vertical relationship timeline */}
        <div className="timeline-list">
          {TIMELINE_SECTIONS.map((section, index) => (
            <div
              key={section.number}
              className={`timeline-row beginning-reveal ${
                index % 2 === 1 ? "is-reversed" : ""
              }`}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-dot">♡</span>
              </div>

              <article className="timeline-card">
                <figure className="scrapbook-frame">
                  <span className="scrapbook-tape" aria-hidden="true" />

                  <div className="scrapbook-photo-wrap">
                    <img
                      src={section.photo}
                      alt={section.photoAlt}
                      className="scrapbook-photo"
                      style={{ objectPosition: section.objectPosition }}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>

                  <figcaption className="scrapbook-caption">
                    {section.caption}
                  </figcaption>
                </figure>

                <div className="timeline-copy">
                  <p className="timeline-step">
                    MEMORY {section.number}
                  </p>
                  <h2 className="timeline-title">{section.title}</h2>
                  <p className="timeline-text">{section.text}</p>
                </div>
              </article>
            </div>
          ))}
        </div>

        <nav
          className="beginning-navigation beginning-reveal"
          aria-label="Chapter navigation"
        >
          <button
            type="button"
            className="beginning-back-button"
            onClick={onBack}
          >
            ← Back
          </button>

          <button
            type="button"
            className="beginning-continue-button"
            onClick={onContinue}
          >
            Continue <span>♡</span>
          </button>
        </nav>
      </div>

      <p className="beginning-footer">
        Every page with you is my favourite chapter ♡
      </p>
    </section>
  );
}

export default OurBeginning;
