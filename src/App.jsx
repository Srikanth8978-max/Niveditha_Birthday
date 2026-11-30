import BirthdayLetter from "./components/BirthdayLetter";
import BirthdayReveal from "./components/BirthdayReveal";
import LittleMemories from "./components/LittleMemories";
import MomentsGallery from "./components/MomentsGallery";
import OurBeginning from "./components/OurBeginning";
import Questions from "./components/Questions";
import { useState } from "react";
import Welcome from "./components/Welcome";

const chapters = [
  { title: "A Little Surprise", number: "01" },
  { title: "A Few Questions", number: "02" },
  { title: "Happy Birthday!", number: "03" },
  { title: "Where It All Began", number: "04" },
  { title: "Our Little Memories", number: "05" },
  { title: "Moments to Remember", number: "06" },
  { title: "A Letter For You", number: "07" },
];

function App() {
  const [activeScreen, setActiveScreen] = useState(0);

  const nextScreen = () => {
    setActiveScreen((current) =>
      Math.min(current + 1, chapters.length - 1)
    );
  };

  const previousScreen = () => {
    setActiveScreen((current) =>
      Math.max(current - 1, 0)
    );
  };

  const current = chapters[activeScreen];

  return (
    <div className="app-container">

      <header className="top-bar">
        <div className="brand">
          <span className="brand-icon">♡</span>
          <span>Our Little Universe</span>
        </div>

        <div className="chapter-count">
          {current.number} / 07
        </div>
      </header>

      <div className="progress-container">
        <div
          className="progress-fill"
          style={{
            width: `${((activeScreen + 1) / chapters.length) * 100}%`,
          }}
        />
      </div>

      {activeScreen === 0 ? (
  <Welcome onContinue={nextScreen} />
) : activeScreen === 1 ? (
  <Questions
    onContinue={nextScreen}
    onBack={previousScreen}
  />
) : activeScreen === 2 ? (
  <BirthdayReveal onContinue={nextScreen} />
) : activeScreen === 3 ? (
  <OurBeginning
    onContinue={nextScreen}
    onBack={previousScreen}
  />
) : activeScreen === 4 ? (
  <LittleMemories
    onContinue={nextScreen}
    onBack={previousScreen}
  />
) : activeScreen === 5 ? (
  <MomentsGallery
    onContinue={nextScreen}
    onBack={previousScreen}
  />
) : activeScreen === 6 ? (
  <BirthdayLetter
    onBack={previousScreen}
    onRestart={() => setActiveScreen(0)}
  />
) : null}

    </div>
  );
}

export default App;
