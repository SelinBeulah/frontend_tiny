import React, { useState, useEffect } from 'react';
import Header from './Header';
import './HealthCheck.css';

const HealthCheck = () => {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_URL = 'http://localhost:3001/api';

  useEffect(() => {
    fetchHealth();
  }, []);

  const fetchHealth = async () => {
    try {
      const response = await fetch(`${API_URL}/health`);
      const data = await response.json();
      setHealth(data);
    } catch (err) {
      setHealth({ status: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header title="System Health" subtitle="Monitor system status and uptime" />
      <div className="card">
        {loading ? (
          <p className="loading-text">Checking health...</p>
        ) : (
          <div className="health-container">
            <div className={`health-status ${health.status === 200 ? 'healthy' : 'error'}`}>
              {health.status === 200 ? '✓ Healthy' : '✗ Error'}
            </div>
            <div className="health-details">
              <p className="health-text">
                <span className="health-label">Version:</span>
                <span className="health-value">{health.version || '1.0'}</span>
              </p>
              <p className="health-text">
                <span className="health-label">Uptime:</span>
                <span className="health-value">
                  {health.uptime ? `${Math.floor(health.uptime / 60)} minutes` : 'N/A'}
                </span>
              </p>
              <button onClick={fetchHealth} className="btn refresh-btn">
                Refresh Status
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthCheck;