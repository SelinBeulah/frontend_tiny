import React, { useState } from 'react';
import { Copy, ExternalLink, Trash2 } from 'lucide-react';
import './LinksTable.css';

const LinksTable = ({ links, onRefresh }) => {
  const [copiedCode, setCopiedCode] = useState('');
  const API_URL = 'http://localhost:3001/api';

  const copyToClipboard = (code) => {
    const shortUrl = `${window.location.origin}/${code}`;
    navigator.clipboard.writeText(shortUrl);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  const handleDelete = async (code) => {
    if (!window.confirm('Are you sure you want to delete this link?')) return;

    try {
      const response = await fetch(`${API_URL}/links/${code}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete');
      onRefresh();
    } catch (err) {
      alert('Error deleting link: ' + err.message);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">All Links</h2>
      {links.length === 0 ? (
        <p className="empty-state">No links yet. Create your first one!</p>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th className="th">Short Code</th>
                <th className="th">Target URL</th>
                <th className="th">Clicks</th>
                <th className="th">Last Clicked</th>
                <th className="th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {links.map((link) => (
                <tr key={link.code} className="tr">
                  <br />
                   <span className="code-cell">/{link.code}</span>
                  <td className="td url-cell">
                    
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="url-link"
                    >
                      {link.url}
                    </a>
                  </td>
                  <td className="td clicks-cell">{link.clicks}</td>
                  <td className="td date-cell">
                    {link.lastClicked
                      ? new Date(link.lastClicked).toLocaleString()
                      : 'Never'}
                  </td>
                  <td className="td actions-cell">
                    <div className="action-btns">
                      <button
                        onClick={() => copyToClipboard(link.code)}
                        className="icon-btn"
                        title="Copy link"
                      >
                        <Copy size={16} />
                        {copiedCode === link.code && (
                          <span className="copied-label">Copied!</span>
                        )}
                      </button>
                      <a
                        href={`/${link.code}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-btn"
                        title="Visit link"
                      >
                        <ExternalLink size={16} />
                      </a>
                      <button
                        onClick={() => handleDelete(link.code)}
                        className="icon-btn delete-btn"
                        title="Delete link"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LinksTable;