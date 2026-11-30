
import { useState } from "react";
import "./Welcome.css";

function Welcome({ onContinue }) {
  const [isOpened, setIsOpened] = useState(false);

  const welcomeMessage =
    "Hey Niveditha! I have created something special just for you. Every little moment with you means more than words can explain. Ready to discover our little world? ❤️";

  return (
    <section className="welcome-screen">

      {/* Background decorations */}
      <div className="welcome-decoration decoration-one">♡</div>
      <div className="welcome-decoration decoration-two">✧</div>
      <div className="welcome-decoration decoration-three">♡</div>
      <div className="welcome-decoration decoration-four">✿</div>

      <div className="welcome-content">

        <p className="welcome-eyebrow">
          A LITTLE SOMETHING MADE WITH LOVE
        </p>

        <h1 className="welcome-heading">
          Hey, Beautiful!
        </h1>

        <p className="welcome-subheading">
          Someone has prepared something special for you...
        </p>

        {/* Envelope */}
        <div className={`envelope-wrapper ${isOpened ? "opened" : ""}`}>

          <div className="envelope">

            <div className="envelope-back"></div>

            <div className="envelope-letter">
              <span className="letter-heart">♡</span>
              <span className="letter-text">For You</span>
            </div>

            <div className="envelope-left"></div>
            <div className="envelope-right"></div>
            <div className="envelope-front"></div>

            <div className="envelope-flap"></div>

            {!isOpened && (
              <div className="envelope-seal">
                ♡
              </div>
            )}

          </div>

        </div>

        {/* Message reveal */}
        {!isOpened ? (
          <div className="welcome-action">
            <p className="envelope-hint">
              Oka Chinna Gift na side nunchi
            </p>

            <button
              className="welcome-button"
              onClick={() => setIsOpened(true)}
            >
              Open Your Letter <span>♡</span>
            </button>
          </div>
        ) : (
          <div className="revealed-message">

            <p className="message-label">
              A MESSAGE JUST FOR YOU
            </p>

            <h2>Dear Niveditha,</h2>

            <p className="message-content">
              {welcomeMessage}
            </p>

            <button
              className="welcome-button discover-button"
              onClick={onContinue}
            >
              Discover Our Little World <span>→</span>
            </button>

          </div>
        )}

      </div>

      <p className="welcome-footer">
        Made with love, just for you ♡
      </p>

    </section>
  );
}

export default Welcome;
