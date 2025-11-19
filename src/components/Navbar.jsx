import React from 'react';
import { Link2, Home, BarChart3, Activity } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <Link2 size={24} />
          <span className="brand-text">TinyLink</span>
        </div>
        <div className="nav-links">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className={`nav-link ${currentPage === 'dashboard' ? 'nav-link-active' : ''}`}
          >
            <Home size={18} />
            Dashboard
          </button>
          <button
            onClick={() => setCurrentPage('stats')}
            className={`nav-link ${currentPage === 'stats' ? 'nav-link-active' : ''}`}
          >
            <BarChart3 size={18} />
            Stats
          </button>
          <button
            onClick={() => setCurrentPage('health')}
            className={`nav-link ${currentPage === 'health' ? 'nav-link-active' : ''}`}
          >
            <Activity size={18} />
            Health
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;