// src/components/Header.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <nav className="navbar">
        <ul className="nav-list">
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/learn" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Learn SIBI
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/translate" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Live Translation
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;