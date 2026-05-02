import React, { useState } from 'react';
import './Flashcards.css';

const cardData = [
  {
    term: 'EVM',
    image: '/images/evm_premium_3d_1777759757723.png',
    definition: 'Electronic Voting Machine. Used in India since the late 1990s to cast and record votes electronically, replacing paper ballots for general elections.',
  },
  {
    term: 'VVPAT',
    image: '/images/vvpat_premium_3d_1777759888347.png',
    definition: 'Voter Verifiable Paper Audit Trail. A machine attached to the EVM that prints a slip showing the candidate voted for, allowing voters to verify their vote.',
  },
  {
    term: 'EPIC',
    image: '/images/epic_premium_3d_1777759904512.png',
    definition: 'Electors Photo Identity Card (Voter ID). Issued by the ECI to eligible voters to prevent electoral fraud and establish identity.',
  },
  {
    term: 'NOTA',
    image: '/images/nota_premium_3d_1777759920464.png',
    definition: 'None of the Above. An option on the EVM that allows a voter to reject all candidates in their constituency.',
  },
  {
    term: 'Model Code of Conduct',
    image: '/images/mcc_premium_3d_1777759943405.png',
    definition: 'A set of guidelines issued by the ECI regulating the conduct of political parties and candidates during elections to ensure free and fair polling.',
  },
  {
    term: 'Form 6',
    image: '/images/form6_premium_3d_1777759958635.png',
    definition: 'The application form for new voters to register their names in the Electoral Roll.',
  }
];

const Flashcard = ({ card }) => {
  return (
    <div className="flashcard-premium">
      <div className="flashcard-glow-border"></div>
      <div className="flashcard-content">
        <div className="flashcard-img-wrapper">
          {card.image && <img src={card.image} alt={card.term} />}
        </div>
        <div className="flashcard-text">
          <h3>{card.term}</h3>
          <p>{card.definition}</p>
        </div>
      </div>
    </div>
  );
};

const Flashcards = () => {
  return (
    <section id="learn" className="section container">
      <div className="section-header text-center">
        <h2>Learn Key Terms</h2>
        <p className="subtitle">Hover or tap the cards to reveal definitions</p>
      </div>
      <div className="flashcards-grid">
        {cardData.map((card, index) => (
          <Flashcard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Flashcards;
