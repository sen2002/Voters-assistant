import React, { useState } from 'react';
import './ProcessTimeline.css';

const steps = [
  {
    title: 'Announcement',
    description: 'The Election Commission of India (ECI) announces the election schedule and the Model Code of Conduct (MCC) comes into effect.',
    icon: '📢'
  },
  {
    title: 'Nominations',
    description: 'Candidates file their nomination papers, which are then scrutinized. Candidates can also withdraw nominations before the deadline.',
    icon: '📝'
  },
  {
    title: 'Campaigning',
    description: 'Political parties and candidates campaign to present their manifestos to the public. Campaigning ends 48 hours before polling.',
    icon: '🎤'
  },
  {
    title: 'Polling Day',
    description: 'Citizens vote using Electronic Voting Machines (EVMs) equipped with VVPATs to ensure their vote is correctly recorded.',
    icon: '🗳️'
  },
  {
    title: 'Counting & Results',
    description: 'Votes are counted on a scheduled day, and the candidate with the highest votes in a constituency is declared the winner.',
    icon: '📊'
  }
];

const ProcessTimeline = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="timeline" className="section container">
      <div className="section-header text-center">
        <h2>The Election Process</h2>
        <p className="subtitle">Understand the journey from announcement to results</p>
      </div>

      <div className="timeline-container glass-panel">
        <div className="timeline-nav">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`timeline-dot ${index === activeStep ? 'active' : ''} ${index < activeStep ? 'completed' : ''}`}
              onClick={() => setActiveStep(index)}
            >
              <div className="dot-icon">{step.icon}</div>
              <span className="dot-label">{step.title}</span>
            </div>
          ))}
          <div className="progress-bar-bg">
             <div 
               className="progress-bar-fill" 
               style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
             ></div>
          </div>
        </div>

        <div className="timeline-content animate-fade-in" key={activeStep}>
          <h3>{steps[activeStep].title}</h3>
          <p>{steps[activeStep].description}</p>
          <div className="step-actions">
             <button 
                className="btn-secondary" 
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
             >
               Previous
             </button>
             <button 
                className="btn-primary" 
                onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                disabled={activeStep === steps.length - 1}
             >
               Next Step
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
