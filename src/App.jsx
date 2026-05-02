import React from 'react';
import Layout from './components/Layout';
import ProcessTimeline from './components/ProcessTimeline';
import EligibilityChecker from './components/EligibilityChecker';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';
import Chatbot from './components/Chatbot';
import './App.css';

function App() {
  return (
    <Layout>
      <main className="main-container">
        {/* Hero Section */}
        <section className="hero-section container animate-fade-in">
          <h1>Welcome to the <span className="highlight">Voters' Portal Assistant</span></h1>
          <p className="hero-subtitle">Your interactive guide to navigating the official Election Commission of India services (voters.eci.gov.in).</p>
          <div className="hero-actions">
            <a href="https://voters.eci.gov.in/" target="_blank" rel="noopener noreferrer" className="btn-primary">Visit Official Portal</a>
            <a href="#services" className="btn-secondary">Explore Features Here</a>
          </div>
        </section>

        <EligibilityChecker />
        
        <section id="services" className="section container">
          <div className="section-header text-center">
          <h2>Key Portal Services Guide</h2>
          <p className="subtitle">Learn what you can do on the ECI portal</p>
        </div>
        <div className="services-grid">
           <div className="service-card glass-panel">
             <h3>📝 Register as a Voter</h3>
             <p>Use <strong>Form 6</strong> on the portal to register as a new voter if you are 18 or above.</p>
           </div>
           <div className="service-card glass-panel">
             <h3>🔍 Search Electoral Roll</h3>
             <p>Find your name in the voter list to ensure you can cast your vote on polling day.</p>
           </div>
           <div className="service-card glass-panel">
             <h3>✅ Track Application</h3>
             <p>Use your reference number to check the status of your submitted forms.</p>
           </div>
        </div>
      </section>

      <div className="divider container"></div>

      <ProcessTimeline />
      
      <div className="divider container"></div>
      
      <Flashcards />
      
      <div className="divider container"></div>
      
      <Quiz />
      
      <Chatbot />
      </main>
    </Layout>
  );
}

export default App;
