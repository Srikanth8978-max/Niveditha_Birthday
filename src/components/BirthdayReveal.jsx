import "./BirthdayReveal.css";

const FLOATING_HEARTS = [
  { id: 1, symbol: "♡", left: "8%", top: "18%", size: "44px", delay: "0s", duration: "6s" },
  { id: 2, symbol: "♥", left: "88%", top: "22%", size: "22px", delay: "1.2s", duration: "5.2s" },
  { id: 3, symbol: "♡", left: "14%", top: "74%", size: "52px", delay: "0.7s", duration: "6.8s" },
  { id: 4, symbol: "♥", left: "84%", top: "70%", size: "26px", delay: "2.1s", duration: "5.8s" },
  { id: 5, symbol: "♡", left: "5%", top: "48%", size: "28px", delay: "1.6s", duration: "6.2s" },
  { id: 6, symbol: "♡", left: "92%", top: "46%", size: "38px", delay: "0.4s", duration: "7s" },
];

const SPARKLES = [
  { id: 1, symbol: "✧", left: "22%", top: "15%", delay: "0s", duration: "3.4s" },
  { id: 2, symbol: "✦", left: "77%", top: "14%", delay: "0.9s", duration: "3.8s" },
  { id: 3, symbol: "✧", left: "24%", top: "54%", delay: "1.5s", duration: "3.2s" },
  { id: 4, symbol: "✦", left: "75%", top: "50%", delay: "0.4s", duration: "4s" },
  { id: 5, symbol: "✧", left: "34%", top: "82%", delay: "1.9s", duration: "3.6s" },
  { id: 6, symbol: "✦", left: "66%", top: "80%", delay: "1.1s", duration: "3.5s" },
];

const CONFETTI_PIECES = [
  { id: 1, left: "7%", delay: "0s", duration: "7.5s", tone: "rose", shape: "petal" },
  { id: 2, left: "15%", delay: "2.2s", duration: "8.4s", tone: "gold", shape: "dot" },
  { id: 3, left: "24%", delay: "1.1s", duration: "7.8s", tone: "deep", shape: "ribbon" },
  { id: 4, left: "33%", delay: "3.6s", duration: "8.8s", tone: "blush", shape: "petal" },
  { id: 5, left: "44%", delay: "0.6s", duration: "8.1s", tone: "gold", shape: "ribbon" },
  { id: 6, left: "56%", delay: "2.9s", duration: "7.6s", tone: "rose", shape: "dot" },
  { id: 7, left: "67%", delay: "1.5s", duration: "8.6s", tone: "deep", shape: "petal" },
  { id: 8, left: "76%", delay: "4.1s", duration: "7.9s", tone: "gold", shape: "dot" },
  { id: 9, left: "85%", delay: "0.9s", duration: "8.3s", tone: "blush", shape: "ribbon" },
  { id: 10, left: "93%", delay: "2.5s", duration: "7.7s", tone: "rose", shape: "petal" },
];

function BirthdayReveal({ onContinue }) {
  return (
    <section className="birthday-screen" aria-labelledby="birthday-heading">
      {/* Ambient floating hearts, sparkles, and subtle confetti */}
      <div className="birthday-ambience" aria-hidden="true">
        {CONFETTI_PIECES.map((piece) => (
          <span
            key={`confetti-${piece.id}`}
            className={`confetti-piece confetti-${piece.tone} confetti-${piece.shape}`}
            style={{
              left: piece.left,
              "--fall-delay": piece.delay,
              "--fall-duration": piece.duration,
            }}
          />
        ))}

        {FLOATING_HEARTS.map((heart) => (
          <span
            key={`heart-${heart.id}`}
            className="floating-heart"
            style={{
              left: heart.left,
              top: heart.top,
              fontSize: heart.size,
              "--float-delay": heart.delay,
              "--float-duration": heart.duration,
            }}
          >
            {heart.symbol}
          </span>
        ))}

        {SPARKLES.map((sparkle) => (
          <span
            key={`sparkle-${sparkle.id}`}
            className="ambient-sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              "--twinkle-delay": sparkle.delay,
              "--twinkle-duration": sparkle.duration,
            }}
          >
            {sparkle.symbol}
          </span>
        ))}
      </div>

      <div className="birthday-card">
        <p className="birthday-eyebrow birthday-stagger">
          CHAPTER 03 · A CELEBRATION OF YOU
        </p>

        <h1 id="birthday-heading" className="birthday-heading birthday-stagger">
          Happy Birthday, <span>Niveditha!</span>
        </h1>

        <p className="birthday-subtitle birthday-stagger">
          Today, the world celebrates someone who makes my world more beautiful.
        </p>

        {/* Animated Birthday Cake */}
        <div className="cake-stage birthday-stagger" aria-hidden="true">
          <div className="cake-glow" />

          <div className="cake">
            {/* Candles */}
            <div className="candles">
              <div className="candle candle-side">
                <div className="candle-flame">
                  <span className="flame-core" />
                </div>
                <div className="candle-wick" />
                <div className="candle-body" />
              </div>

              <div className="candle candle-center">
                <div className="candle-flame">
                  <span className="flame-core" />
                </div>
                <div className="candle-wick" />
                <div className="candle-body" />
              </div>

              <div className="candle candle-side">
                <div className="candle-flame">
                  <span className="flame-core" />
                </div>
                <div className="candle-wick" />
                <div className="candle-body" />
              </div>
            </div>

            {/* Top tier */}
            <div className="cake-tier tier-top">
              <div className="tier-icing">
                <span className="icing-drip drip-1" />
                <span className="icing-drip drip-2" />
                <span className="icing-drip drip-3" />
                <span className="icing-drip drip-4" />
              </div>
              <div className="tier-heart">♡</div>
            </div>

            {/* Bottom tier */}
            <div className="cake-tier tier-bottom">
              <div className="tier-icing tier-icing-rose">
                <span className="icing-drip drip-1" />
                <span className="icing-drip drip-2" />
                <span className="icing-drip drip-3" />
                <span className="icing-drip drip-4" />
                <span className="icing-drip drip-5" />
              </div>
              <div className="cake-pearls">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            {/* Pedestal stand */}
            <div className="cake-plate" />
            <div className="cake-stand-stem" />
            <div className="cake-stand-base" />
          </div>

          <span className="cake-sparkle cs-left">✦</span>
          <span className="cake-sparkle cs-right">✧</span>
          <span className="cake-sparkle cs-top">✦</span>
        </div>

        {/* Birthday Message */}
        <div className="birthday-message-box birthday-stagger">
          <div className="message-divider">
            <span className="divider-line" />
            <span className="divider-heart">♡</span>
            <span className="divider-line" />
          </div>

          <p className="birthday-message">
            &ldquo;You deserve all the happiness, love, and beautiful moments
            this world has to offer. I hope this year brings you everything your
            heart wishes for.&rdquo;
          </p>
        </div>

        <div className="birthday-actions birthday-stagger">
          <button
            type="button"
            className="birthday-continue-button"
            onClick={onContinue}
          >
            Continue Our Story <span>♡</span>
          </button>
        </div>
      </div>

      <p className="birthday-footer">
        Here&rsquo;s to you, today and always ♡
      </p>
    </section>
  );
}

export default BirthdayReveal;
