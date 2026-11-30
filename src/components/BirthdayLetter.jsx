import { useEffect, useState } from "react";
import "./BirthdayLetter.css";

const FLOATING_ACCENTS = [
  { id: 1, symbol: "♡", left: "6%", top: "10%", size: "42px", delay: "0s", duration: "6.4s" },
  { id: 2, symbol: "✧", left: "91%", top: "14%", size: "22px", delay: "1.1s", duration: "5.2s" },
  { id: 3, symbol: "♥", left: "89%", top: "48%", size: "20px", delay: "1.8s", duration: "5.8s" },
  { id: 4, symbol: "♡", left: "5%", top: "58%", size: "48px", delay: "0.8s", duration: "6.8s" },
  { id: 5, symbol: "✧", left: "11%", top: "86%", size: "24px", delay: "1.4s", duration: "5.5s" },
  { id: 6, symbol: "♡", left: "88%", top: "84%", size: "38px", delay: "0.4s", duration: "6.1s" },
];

const LETTER_PARAGRAPHS = [
  "Happy Birthday to the most special person in my life!",
  "Ekkadinunchi start cheyali march 21 2025 May be aaroju nunchi nadhi nenu realise aina moment nenu ontarivadini kadh nakantu na manishi undhi ani...",
  "Nenu ninnu entha love chestha ani neek kuda telvadhi nanaa i mean nvu uhichinandhaniki anaa ekkuva ney untadhi...",
  "Thank you nanaa natho prathi phase lo unnandhuku I know nen oka hard phase lo velthu unna nanaa but nak nammakam undhi time changes iroju natho unna nvu na time manchiga marinapudu kuda undali nanaa nee kosam adhi cheyali idhi cheyali ani chaala untadhi nanaa but nak matalo cheppadam ishtam undadhu time ochinapud chupistha...",
  "Chaala phases life lo inka chaala neetho travel cheyali we need to create more memories and needs to celebrate more birthdays like this...",
  "I always feel proud nanaa nvu na side unandhuku nee support nen unna ani cheppey dhairyam that's enough for life entha kolpoyina kani mala paiki ravochu jeevitham lo manakantu oka manishi untey ilaa and Iam always feel lucky to have you...",
  "Once again Happy Birthday to my Love, you are not only Lover you are Everything to me Freind, BestFreind, Mother, Father, Sister... love you nanaa inka chaala chepalani undhi but em chepali o ardam aithaledhu Happy Birthday nanaa Love You Love you So much..."

];

function BirthdayLetter({ onBack, onRestart }) {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [letterRevealed, setLetterRevealed] = useState(false);

  useEffect(() => {
    if (!envelopeOpened || letterRevealed) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const delayMs = prefersReducedMotion ? 100 : 750;
    const timer = window.setTimeout(() => {
      setLetterRevealed(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [envelopeOpened, letterRevealed]);

  const handleOpenLetter = () => {
    setEnvelopeOpened(true);
  };

  return (
    <section
      className="letter-screen"
      aria-labelledby="letter-heading"
    >
      {/* Subtle floating hearts & sparkles */}
      <div className="letter-ambience" aria-hidden="true">
        {FLOATING_ACCENTS.map((item) => (
          <span
            key={item.id}
            className="letter-float-accent"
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

      <div className="letter-container">
        <header className="letter-header letter-entrance">
          <p className="letter-eyebrow">JUST A FEW WORDS FROM MY HEART</p>

          <h1 id="letter-heading" className="letter-heading">
            A Letter For You
          </h1>

          <p className="letter-subtitle">
            Some feelings are too special to fit into ordinary words.
          </p>
        </header>

        {/* Closed Envelope Stage */}
        {!letterRevealed && (
          <div className="envelope-stage letter-entrance">
            <div
              className={`stationery-envelope-wrap ${
                envelopeOpened ? "is-opening" : ""
              }`}
              aria-hidden="true"
            >
              <div className="stationery-envelope">
                <div className="stationery-back" />

                <div className="stationery-peek-sheet">
                  <span className="peek-heart">♡</span>
                  <span className="peek-name">For Niveditha</span>
                </div>

                <div className="stationery-left" />
                <div className="stationery-right" />
                <div className="stationery-front" />
                <div className="stationery-flap" />

                <div className="stationery-seal">
                  <span>♡</span>
                </div>
              </div>
            </div>

            <p className="envelope-prompt">
              A quiet note sealed with love, waiting just for you.
            </p>

            <div className="letter-closed-actions">
              <button
                type="button"
                className="letter-back-button"
                onClick={onBack}
              >
                ← Back
              </button>

              <button
                type="button"
                className="open-letter-button"
                onClick={handleOpenLetter}
                disabled={envelopeOpened}
              >
                {envelopeOpened ? "Opening..." : "Open My Letter ♡"}
              </button>
            </div>
          </div>
        )}

        {/* Revealed Handwritten Letter Paper & Final Keepsake */}
        <div className="letter-paper-stage" hidden={!letterRevealed}>
          <article className="letter-paper" aria-label="Birthday letter">
            <div className="paper-ornament-top" aria-hidden="true">
              <span className="ornament-line" />
              <span className="ornament-icon">♡</span>
              <span className="ornament-line" />
            </div>

            <p className="letter-salutation letter-line">Dear Bangaram,</p>

            <div className="letter-body">
              {LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="letter-paragraph letter-line"
                  style={{ "--line-index": index + 1 }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className="letter-signoff letter-line"
              style={{ "--line-index": LETTER_PARAGRAPHS.length + 1 }}
            >
              <p className="signoff-warm">With lots of love,</p>
              <p className="signoff-name">Yours ❤️</p>
            </div>
          </article>

          {/* Final romantic visual & closing message */}
          <div className="final-keepsake">
            <div className="keepsake-emblem" aria-hidden="true">
              <span className="keepsake-glow" />
              <span className="keepsake-sparkle ks-left">✧</span>
              <span className="keepsake-heart">♡</span>
              <span className="keepsake-sparkle ks-right">✦</span>
            </div>

            <p className="keepsake-dedication">
              Every chapter of this little universe was made for you.
            </p>

            <p className="keepsake-wish">Happy Birthday, Nanna! ❤️</p>

            <nav
              className="final-navigation"
              aria-label="Final chapter navigation"
            >
              <button
                type="button"
                className="letter-back-button"
                onClick={onBack}
              >
                ← Back
              </button>

              <button
                type="button"
                className="restart-story-button"
                onClick={onRestart}
              >
                Read Our Story Again
              </button>
            </nav>
          </div>
        </div>
      </div>

      <p className="letter-footer">
        Forever yours, in every chapter ♡
      </p>
    </section>
  );
}

export default BirthdayLetter;
