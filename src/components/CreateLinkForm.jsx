import React, { useState } from 'react';
import './CreateLinkForm.css';

const CreateLinkForm = ({ onLinkCreated }) => {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const API_URL = 'http://localhost:3001/api';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/links`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          customCode: customCode || undefined
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create link');
      }

      setSuccess(`Short link created: ${window.location.origin}/${data.code}`);
      setUrl('');
      setCustomCode('');
      onLinkCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Create Short Link</h2>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label className="label">Target URL *</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/very-long-url"
            required
            className="input"
          />
        </div>
        <div className="form-group">
          <label className="label">Custom Short Code (optional)</label>
          <input
            type="text"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
            placeholder="e.g., docs"
            pattern="[a-zA-Z0-9_-]+"
            className="input"
          />
          <small className="help-text">Leave empty for auto-generated code</small>
        </div>
        {error && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        <button type="submit" disabled={loading} className="btn">
          {loading ? 'Creating...' : 'Create Short Link'}
        </button>
      </form>
    </div>
  );
};

export default CreateLinkForm;