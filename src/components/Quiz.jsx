import React, { useState } from 'react';
import './Quiz.css';

const questions = [
  {
    question: "What is the minimum voting age in India?",
    options: ["16", "18", "21", "25"],
    correctAnswer: 1
  },
  {
    question: "Which body conducts elections to the Lok Sabha in India?",
    options: ["Parliament", "Supreme Court", "Election Commission of India", "President"],
    correctAnswer: 2
  },
  {
    question: "What does VVPAT stand for?",
    options: ["Voter Verifiable Paper Audit Trail", "Voting Verification Panel And Tool", "Voter Validation Print And Trail", "Visual Verification Print Audit Tool"],
    correctAnswer: 0
  },
  {
    question: "Which form is used for registering as a new voter?",
    options: ["Form 4", "Form 6", "Form 8", "Form 10"],
    correctAnswer: 1
  },
  {
    question: "What does NOTA represent on the EVM?",
    options: ["No Other True Alternative", "None Of The Above", "National Organization of Testing Authorities", "None Of The Answers"],
    correctAnswer: 1
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const handleAnswerClick = (index) => {
    if (selectedOption !== null) return; // Prevent multiple clicks
    
    setSelectedOption(index);
    
    if (index === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedOption(null);
      } else {
        setShowScore(true);
      }
    }, 1000);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
  };

  return (
    <section id="quiz" className="section container">
      <div className="section-header text-center">
        <h2>Test Your Knowledge</h2>
        <p className="subtitle">Take this quick quiz to see what you've learned</p>
      </div>

      <div className="quiz-container glass-panel">
        {showScore ? (
          <div className="score-section animate-fade-in">
            <h3>Quiz Completed!</h3>
            <p className="score-text">You scored {score} out of {questions.length}</p>
            <div className="score-bar">
               <div 
                 className="score-fill" 
                 style={{ width: `${(score / questions.length) * 100}%` }}
               ></div>
            </div>
            <p className="score-message">
              {score === questions.length ? "Perfect! You're an expert." : 
               score >= 3 ? "Good job! You know the basics well." : 
               "Keep learning! Review the flashcards to improve."}
            </p>
            <button className="btn-primary" onClick={restartQuiz}>Retake Quiz</button>
          </div>
        ) : (
          <div className="question-section animate-fade-in" key={currentQuestion}>
            <div className="question-count">
              <span>Question {currentQuestion + 1}</span>/{questions.length}
            </div>
            <div className="question-text">{questions[currentQuestion].question}</div>
            <div className="answer-section">
              {questions[currentQuestion].options.map((option, index) => {
                let buttonClass = "option-btn";
                if (selectedOption !== null) {
                   if (index === questions[currentQuestion].correctAnswer) {
                      buttonClass += " correct";
                   } else if (index === selectedOption) {
                      buttonClass += " incorrect";
                   }
                }
                
                return (
                  <button
                    key={index}
                    className={buttonClass}
                    onClick={() => handleAnswerClick(index)}
                    disabled={selectedOption !== null}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Quiz;
