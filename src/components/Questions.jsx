
import { useState } from "react";
import "./Questions.css";

const questions = [
  {
    question: "Who is more stubborn between us?",
    subtitle: "Be honest... I already know the answer! 😜",
    options: ["Me 🙈", "You 😂", "Both of us ❤️"],
    response: "Haha! That's one of the things that makes us US! ❤️",
  },
  {
    question: "Who usually says sorry first?",
    subtitle: "Let's see who has the bigger heart! 🥰",
    options: ["Me ❤️", "You 💗", "We both do"],
    response: "No matter who says it first, we're always a team. 💕",
  },
  {
    question: "What makes our relationship special?",
    subtitle: "Choose what feels closest to your heart.",
    options: [
      "Our endless conversations 💬",
      "Our crazy moments 😂",
      "The little things we share ❤️",
      "Everything about us 🥹",
    ],
    response: "And that's exactly why our story is so special! ❤️",
  },
];

function Questions({ onContinue, onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQuestion];

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (!selectedAnswer) return;

    const updatedAnswers = [...answers, selectedAnswer];
    setAnswers(updatedAnswers);
    setSelectedAnswer("");

    if (currentQuestion === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrentQuestion((previous) => previous + 1);
    }
  };

  const restartQuestions = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setAnswers([]);
    setFinished(false);
  };

  return (
    <section className="questions-screen">

      <div className="question-decoration q-decoration-one">♡</div>
      <div className="question-decoration q-decoration-two">✧</div>

      {!finished ? (
        <div className="question-card">

          <p className="question-eyebrow">
            A LITTLE GAME ABOUT US
          </p>

          <div className="question-progress">
            {questions.map((item, index) => (
              <div
                key={index}
                className={`question-progress-item ${
                  index <= currentQuestion ? "completed" : ""
                }`}
              />
            ))}
          </div>

          <p className="question-counter">
            QUESTION {currentQuestion + 1} OF {questions.length}
          </p>

          <div className="question-heart">♡</div>

          <h1>{question.question}</h1>

          <p className="question-subtitle">
            {question.subtitle}
          </p>

          <div className="answer-options">
            {question.options.map((option) => (
              <button
                key={option}
                className={`answer-option ${
                  selectedAnswer === option ? "selected" : ""
                }`}
                onClick={() => handleAnswer(option)}
              >
                <span>{option}</span>
                <span className="option-check">
                  {selectedAnswer === option ? "♥" : "♡"}
                </span>
              </button>
            ))}
          </div>

          <div className="question-actions">
            <button className="question-back" onClick={onBack}>
              ← Back
            </button>

            <button
              className="question-next"
              disabled={!selectedAnswer}
              onClick={handleNext}
            >
              {currentQuestion === questions.length - 1
                ? "Finish ♡"
                : "Next Question →"}
            </button>
          </div>

        </div>
      ) : (
        <div className="question-complete">

          <div className="complete-heart">♡</div>

          <p className="question-eyebrow">
            YOU DID IT!
          </p>

          <h1>Aww, Niveditha! ❤️</h1>

          <p className="complete-message">
            Every answer is special because it's about us.
            And honestly, my favourite thing will always be
            making beautiful memories with you.
          </p>

          <div className="answer-summary">
            {answers.map((answer, index) => (
              <div className="summary-item" key={index}>
                <span>0{index + 1}</span>
                <p>{answer}</p>
                <span>♡</span>
              </div>
            ))}
          </div>

          <button className="question-next final-question-button"
            onClick={onContinue}
          >
            One More Surprise <span>→</span>
          </button>

          <button
            className="restart-question"
            onClick={restartQuestions}
          >
            Play Again
          </button>

        </div>
      )}

      <p className="question-footer">
        Every little answer makes our story sweeter ♡
      </p>

    </section>
  );
}

export default Questions;
