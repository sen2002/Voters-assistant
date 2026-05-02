import React, { useState, useEffect } from 'react';
import './Layout.css';

const Layout = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDark]);

  return (
    <div className="layout-container">
      <header className="glass-header">
        <div className="container header-content">
          <div className="logo">
            <span className="logo-icon">🇮🇳</span>
            <div className="logo-text">
              <h1>Voters' Portal Assistant</h1>
              <span className="assistant-badge">AI Assistant to eci.gov.in</span>
            </div>
          </div>
          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#timeline">Process</a>
            <a href="#learn">Learn</a>
            <a href="#quiz">Quiz</a>
            <button className="theme-toggle" onClick={() => setIsDark(!isDark)}>
              {isDark ? '☀️' : '🌙'}
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="glass-footer">
        <div className="container footer-content">
          <p>&copy; {new Date().getFullYear()} AI Assistant for Voters' Services Portal.</p>
          <p className="disclaimer">Disclaimer: This is an unofficial AI educational tool. Always refer to the official Election Commission of India website (voters.eci.gov.in) for definitive information and to submit forms.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
