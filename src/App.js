import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import StatsPage from './components/StatsPage';
import HealthCheck from './components/HealthCheck';
import './App.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = 'http://localhost:3001/api';

  useEffect(() => {
    if (currentPage === 'dashboard') {
      fetchLinks();
    }
  }, [currentPage]);

  const fetchLinks = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/links`);
      const data = await response.json();
      setLinks(data);
    } catch (err) {
      console.error('Error fetching links:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="main">
        {currentPage === 'dashboard' && (
          <Dashboard 
            links={links} 
            loading={loading} 
            onRefresh={fetchLinks} 
          />
        )}
        
        {currentPage === 'stats' && <StatsPage />}
        
        {currentPage === 'health' && <HealthCheck />}
      </main>
    </div>
  );
};

export default App;
