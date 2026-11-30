import "./LittleMemories.css";

const FLOATING_ACCENTS = [
  { id: 1, symbol: "♡", left: "5%", top: "9%", size: "44px", delay: "0s", duration: "6.4s" },
  { id: 2, symbol: "✧", left: "92%", top: "13%", size: "22px", delay: "1.1s", duration: "5.2s" },
  { id: 3, symbol: "♥", left: "90%", top: "48%", size: "20px", delay: "1.7s", duration: "5.8s" },
  { id: 4, symbol: "♡", left: "4%", top: "54%", size: "48px", delay: "0.7s", duration: "6.8s" },
  { id: 5, symbol: "✧", left: "9%", top: "88%", size: "24px", delay: "1.4s", duration: "5.5s" },
  { id: 6, symbol: "♡", left: "89%", top: "86%", size: "38px", delay: "0.4s", duration: "6.1s" },
];

const MEMORY_CARDS = [
  {
    number: "01",
    title: "Your Beautiful Smile",
    caption: "One smile from you can make my entire day.",
    photo: "/images/little-memories/memory-1.jpg",
    photoAlt: "Both of us smiling brightly together",
    objectPosition: "center 52%",
    layout: "feature",
    tapeStyle: "center",
  },
  {
    number: "02",
    title: "Our Crazy Moments",
    caption: "Life is never boring when we're together.",
    photo: "/images/little-memories/memory-2.jpg",
    photoAlt: "Playful video call moment together",
    objectPosition: "center 92%",
    layout: "square",
    tapeStyle: "corner",
  },
  {
    number: "03",
    title: "Little Adventures",
    caption: "Every little outing becomes a beautiful memory.",
    photo: "/images/little-memories/memory-3.jpg",
    photoAlt: "Our little outing memory together",
    objectPosition: "center 55%",
    layout: "portrait",
    tapeStyle: "center",
  },
  {
    number: "04",
    title: "Endless Conversations",
    caption: "I could talk with you for hours and never get bored.",
    photo: "/images/little-memories/memory-4.jpg",
    photoAlt: "Making a heart over a video call together",
    objectPosition: "center 95%",
    layout: "portrait",
    tapeStyle: "corner",
  },
  {
    number: "05",
    title: "Random Happiness",
    caption: "The unexpected moments are sometimes the best ones.",
    photo: "/images/little-memories/memory-5.jpg",
    photoAlt: "Cute candid moment together with heart stickers",
    objectPosition: "center 62%",
    layout: "portrait",
    tapeStyle: "center",
  },
  {
    number: "06",
    title: "My Favourite Person",
    caption:
      "No matter where we go, you're my favourite part of every moment.",
    photo: "/images/little-memories/memory-6.jpg",
    photoAlt: "Niveditha smiling gracefully in black and red traditional attire",
    objectPosition: "50% 25%",
    layout: "keepsake",
    tapeStyle: "center",
  },
];

function LittleMemories({ onContinue, onBack }) {
  return (
    <section
      className="memories-screen"
      aria-labelledby="memories-heading"
    >
      {/* Decorative floating hearts & sparkles */}
      <div className="memories-ambience" aria-hidden="true">
        {FLOATING_ACCENTS.map((item) => (
          <span
            key={item.id}
            className="memories-float-accent"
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

      <div className="memories-container">
        <header className="memories-header memories-reveal">
          <p className="memories-eyebrow">THE LITTLE THINGS MEAN THE MOST</p>

          <h1 id="memories-heading" className="memories-heading">
            Our Little Memories
          </h1>

          <p className="memories-subtitle">
            Some moments may seem small, but with you, they become my favourite
            memories.
          </p>
        </header>

        {/* Scrapbook grid */}
        <div className="memories-grid">
          {MEMORY_CARDS.map((card, index) => (
            <article
              key={card.number}
              className={`memory-card memory-card-${card.layout} memories-reveal`}
            >
              <span
                className={`memory-tape memory-tape-${card.tapeStyle}`}
                aria-hidden="true"
              />

              <div className="memory-media">
                <img
                  src={card.photo}
                  alt={card.photoAlt}
                  className="memory-photo"
                  style={{ objectPosition: card.objectPosition }}
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>

              <div className="memory-body">
                <span className="memory-tag">#{card.number} ♡</span>
                <h2 className="memory-title">{card.title}</h2>
                <p className="memory-caption">{card.caption}</p>
              </div>
            </article>
          ))}
        </div>

        <nav
          className="memories-navigation memories-reveal"
          aria-label="Chapter navigation"
        >
          <button
            type="button"
            className="memories-back-button"
            onClick={onBack}
          >
            ← Back
          </button>

          <button
            type="button"
            className="memories-continue-button"
            onClick={onContinue}
          >
            Continue <span>♡</span>
          </button>
        </nav>
      </div>

      <p className="memories-footer">
        Little moments, endless love, forever ours ♡
      </p>
    </section>
  );
}

export default LittleMemories;
