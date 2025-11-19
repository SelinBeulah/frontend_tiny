import React from 'react';
import Header from './Header';
import CreateLinkForm from './CreateLinkForm';
import LinksTable from './LinksTable';

const Dashboard = ({ links, loading, onRefresh }) => {
  return (
    <div>
      <Header 
        title="Dashboard" 
        subtitle="Create and manage your short links" 
      />
      <CreateLinkForm onLinkCreated={onRefresh} />
      {loading ? (
        <p className="loading-text">Loading links...</p>
      ) : (
        <LinksTable links={links} onRefresh={onRefresh} />
      )}
    </div>
  );
};

export default Dashboard;