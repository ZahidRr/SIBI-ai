// src/pages/landingPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/landingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStartedClick = () => {
    navigate('/translate');
  };

  const handleLearnMoreClick = () => {
    navigate('/learn');
  };

  return (
    <>
      <Header />
      <div className="landing-page">
        <div className="landing-page-container">
          <div className="content-wrapper">
            <div className="text-content">
              <h1>Belajar SIBI Alfabet dengan Computer Vision</h1>
              <p>Fitur Live Cam untuk mengenali gerakan tanganmu dan pelajari huruf-huruf dasar SIBI dengan cara yang menyenangkan.</p>
              <div className="button-container">
                <button className="btn btn-primary" onClick={handleGetStartedClick}>Get Started</button>
                <button className="btn btn-secondary" onClick={handleLearnMoreClick}>Learn More</button>
              </div>
            </div>
            <div className="image-container"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingPage;