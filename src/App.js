// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/landingPage'; // <-- Perbaikan di sini
import GetStarted from './pages/getStarted';   // <-- Perbaikan di sini
import LearnPage from './pages/learnPage';     // <-- Perbaikan di sini
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/translate" element={<GetStarted />} /> 
      </Routes>
    </Router>
  );
}

export default App;