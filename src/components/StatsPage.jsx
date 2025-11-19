import React, { useState, useEffect } from 'react';
import Header from './Header';
import './StatsPage.css';

const StatsPage = ({ code }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchCode, setSearchCode] = useState('');
  const API_URL = 'http://localhost:3001/api';

  useEffect(() => {
    if (code) {
      fetchStats(code);
    } else {
      setLoading(false);
    }
  }, [code]);

  const fetchStats = async (searchCode) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}/links/${searchCode}`);
      if (!response.ok) throw new Error('Link not found');
      const data = await response.json();
      setStats(data);
    } catch (err) {
      setError(err.message);
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchCode.trim()) {
      fetchStats(searchCode.trim());
    }
  };

  return (
    <div>
      <Header title="Link Statistics" subtitle="View detailed stats for a specific link" />
      
      <div className="card">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            placeholder="Enter short code (e.g., docs)"
            className="input search-input"
          />
          <button type="submit" className="btn">
            Search
          </button>
        </form>
      </div>

      {loading && <p className="loading-text">Loading...</p>}
      {error && <div className="error-msg">{error}</div>}
      
      {stats && (
        <div className="card">
          <h2 className="card-title">/{stats.code}</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Target URL</p>
              <a
                href={stats.url}
                target="_blank"
                rel="noopener noreferrer"
                className="stat-value stat-url"
              >
                {stats.url}
              </a>
            </div>
            <div className="stat-card">
              <p className="stat-label">Total Clicks</p>
              <p className="stat-value-big">{stats.clicks}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Last Clicked</p>
              <p className="stat-value">
                {stats.lastClicked
                  ? new Date(stats.lastClicked).toLocaleString()
                  : 'Never'}
              </p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Created</p>
              <p className="stat-value">
                {new Date(stats.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsPage;