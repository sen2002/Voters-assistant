import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const faqs = {
  "how to register": "You can register as a new voter by filling out Form 6 online at voters.eci.gov.in. Go to the 'Forms' section on the homepage and select 'Fill Form 6'.",
  "what is form 6": "Form 6 is the application form for new voters to register their names in the Electoral Roll. You can find it under the 'Forms' section on the portal.",
  "what is form 7": "Form 7 is used for objecting to a proposed inclusion of a name or requesting deletion of a name from the electoral roll.",
  "what is form 8": "Form 8 is used for shifting of residence, correction of entries in the existing electoral roll, replacement of EPIC, or marking as Person with Disability (PwD).",
  "track application": "To track your application, go to voters.eci.gov.in, click on 'Track Application Status' on the right side panel, and enter your reference number and state.",
  "search name": "You can search your name in the voter list by clicking 'Search in Electoral Roll' on the portal homepage. You can search by details, EPIC, or mobile number."
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! I am your AI Assistant for the Voters' Services Portal. How can I help you navigate the portal today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleVoiceInput = () => {
    setIsListening(true);
    // Simulate voice recognition delay
    setTimeout(() => {
      setIsListening(false);
      setInput('How to register');
    }, 2500);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim().toLowerCase();
    setMessages(prev => [...prev, { text: input, isBot: false }]);
    setInput('');

    // Simulate bot thinking
    setTimeout(() => {
      let botResponse = "I'm sorry, I don't have information on that specific topic. Try asking about 'Form 6', 'track application', 'search name', or 'Form 8'.";
      
      for (const [key, response] of Object.entries(faqs)) {
        if (userMessage.includes(key)) {
          botResponse = response;
          break;
        }
      }

      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 600);
  };

  const predefinedQuestions = ["What is Form 6?", "Track application", "Search name"];

  return (
    <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
      {!isOpen && (
        <button className="chat-toggle-btn" onClick={() => setIsOpen(true)}>
          <span className="chat-icon">💬</span>
          <span className="chat-tooltip">Ask a question!</span>
        </button>
      )}

      {isOpen && (
        <div className="chat-window glass-panel">
          <div className="chat-header">
            <div className="chat-title">
              <span className="bot-icon">🤖</span>
              <h3>Quick Solution Bot</h3>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.isBot ? 'bot' : 'user'}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {messages.length < 3 && (
            <div className="chat-suggestions">
              {predefinedQuestions.map((q, i) => (
                <button 
                  key={i} 
                  className="suggestion-btn"
                  onClick={() => setInput(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="chat-input-wrapper">
            {isListening ? (
              <div className="listening-indicator">
                <div className="wave"></div>
                <div className="wave"></div>
                <div className="wave"></div>
                <div className="wave"></div>
                <span>Listening...</span>
              </div>
            ) : (
              <form className="chat-input-area" onSubmit={handleSend}>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  className="chat-input"
                />
                <button type="button" className="voice-btn" onClick={handleVoiceInput} title="Use Voice Input">
                  🎤
                </button>
                <button type="submit" className="send-btn" disabled={!input.trim()}>
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
