import React, { useState } from 'react';
import Header from '../components/Header';
import '../styles/learnPage.css';

const LearnPage = () => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const [showPopup, setShowPopup] = useState(false);
  const [popupImage, setPopupImage] = useState('');

  const openPopup = (letter) => {
    setPopupImage(`/images/alphabet/${letter}_popup.jpg`);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      <Header />
      <div className="learn-page">
        <div className="content">
          <div className="alphabet-grid">
            {alphabet.map((letter) => (
              <div
                key={letter}
                className="alphabet-item"
                onClick={() => openPopup(letter)} 
              >
                <img src={`/images/${letter}.jpg`} alt={`${letter} sign`} />
                <p>{letter}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Kode Pop-up --- */}
      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close-btn" onClick={closePopup}>&times;</button>
            <img src={popupImage} alt="Enlarged sign" />
          </div>
        </div>
      )}
    </>
  );
};

export default LearnPage;