import React, { useState } from 'react';
import './EligibilityChecker.css';

const EligibilityChecker = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      id: 'citizen',
      text: 'Are you a citizen of India?',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false }
      ]
    },
    {
      id: 'age',
      text: 'Will you be 18 years or older on January 1st of this year?',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false }
      ]
    },
    {
      id: 'resident',
      text: 'Are you an ordinary resident of the polling area?',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false }
      ]
    }
  ];

  const handleAnswer = (value) => {
    const newAnswers = { ...answers, [questions[step].id]: value };
    setAnswers(newAnswers);
    
    if (value === false || step === questions.length - 1) {
      setStep(questions.length); // Go to results
    } else {
      setStep(step + 1);
    }
  };

  const resetChecker = () => {
    setStep(0);
    setAnswers({});
  };

  const renderContent = () => {
    if (step < questions.length) {
      const q = questions[step];
      return (
        <div className="checker-question animate-fade-in">
          <div className="step-indicator">Question {step + 1} of {questions.length}</div>
          <h3>{q.text}</h3>
          <div className="checker-options">
            {q.options.map((opt, i) => (
              <button 
                key={i} 
                className="btn-checker" 
                onClick={() => handleAnswer(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Results logic
    const isEligible = answers.citizen && answers.age && answers.resident;

    if (isEligible) {
      return (
        <div className="checker-result success animate-fade-in">
          <div className="result-icon">✅</div>
          <h3>You are eligible to vote!</h3>
          <p>Great! Since you meet all the criteria, you can register as a voter by filling out Form 6.</p>
          <div className="checker-actions">
            <a href="https://voters.eci.gov.in/" target="_blank" rel="noreferrer" className="btn-primary">Apply for Form 6 Now</a>
            <button onClick={resetChecker} className="btn-text">Start Over</button>
          </div>
        </div>
      );
    } else {
      let reason = "";
      if (!answers.citizen) reason = "Only Indian citizens are eligible to vote in Indian elections.";
      else if (!answers.age) reason = "You must be at least 18 years old to vote.";
      else if (!answers.resident) reason = "You must be an ordinary resident of the constituency to vote there.";

      return (
        <div className="checker-result failure animate-fade-in">
          <div className="result-icon">⚠️</div>
          <h3>Not Eligible Yet</h3>
          <p>{reason}</p>
          <button onClick={resetChecker} className="btn-secondary" style={{ marginTop: '1rem' }}>Check Again</button>
        </div>
      );
    }
  };

  return (
    <section id="eligibility" className="section container">
      <div className="checker-wrapper glass-panel">
        <div className="checker-header">
          <h2>Check Your Eligibility</h2>
          <p>Answer a few quick questions to see if you can register to vote.</p>
        </div>
        <div className="checker-body">
          {renderContent()}
        </div>
        <div className="checker-progress">
          <div 
            className="progress-bar" 
            style={{ width: `${(step / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default EligibilityChecker;
