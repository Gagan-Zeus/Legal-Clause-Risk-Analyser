import React, { useState } from 'react';

const LandingPage = ({ onAnalyze }) => {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [useText, setUseText] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    handleFileSelect(droppedFile);
  };

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    // Check file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    // Check file type
    const validTypes = ['text/plain', 'application/pdf'];
    if (!validTypes.includes(selectedFile.type) &&
        !selectedFile.name.match(/\.(txt|pdf)$/i)) {
      setError('Only PDF and TXT files are supported');
      return;
    }

    setFile(selectedFile);
    setError('');
  };

  const handleFileInput = (e) => {
    handleFileSelect(e.target.files[0]);
  };

  const handleAnalyze = () => {
    if (useText) {
      if (!text.trim()) {
        setError('Please enter some contract text');
        return;
      }
      onAnalyze(text);
    } else {
      if (!file) {
        setError('Please select a file');
        return;
      }
      onAnalyze(file);
    }
  };

  return (
    <div className="landing">
      <div className="hero">
        <div className="disclaimer">
          <span>This tool does NOT provide legal advice. Consult a qualified attorney.</span>
        </div>

        <h1>Legal Clause Risk Analyzer</h1>
        <p>
          Upload any contract or agreement and get instant risk analysis with AI-powered
          clause detection, risk scoring, and safer rewrites.
        </p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '1rem' }}>
          <button
            className={!useText ? 'btn btn-primary' : 'btn btn-secondary'}
            onClick={() => setUseText(false)}
          >
            📄 Upload File
          </button>
          <button
            className={useText ? 'btn btn-primary' : 'btn btn-secondary'}
            onClick={() => setUseText(true)}
          >
            ✍️ Paste Text
          </button>
        </div>
      </div>

      {!useText ? (
        <div
          className={`upload-box ${isDragging ? 'drag-active' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input').click()}
        >
          <input
            id="file-input"
            type="file"
            accept=".txt,.pdf"
            onChange={handleFileInput}
            style={{ display: 'none' }}
          />

          <div className="upload-icon">📄</div>
          <div className="upload-text">
            {file ? file.name : 'Click to browse or drag & drop your contract'}
          </div>
          <div className="upload-hint">
            Supports PDF and TXT files (max 10MB)
          </div>
        </div>
      ) : (
        <div style={{ width: '100%', maxWidth: '600px' }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your contract text here..."
            style={{
              width: '100%',
              minHeight: '300px',
              padding: '1rem',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              fontSize: '0.95rem',
              fontFamily: 'inherit',
              resize: 'vertical'
            }}
          />
        </div>
      )}

      {error && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'var(--risk-high-light)',
          color: 'var(--risk-high)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--risk-high)'
        }}>
          {error}
        </div>
      )}

      {(file || text.trim()) && (
        <div style={{ marginTop: '2rem' }}>
          <button
            className="btn btn-primary"
            onClick={handleAnalyze}
            style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
          >
            🔍 Analyze Contract
          </button>
        </div>
      )}

      <div style={{
        marginTop: '3rem',
        maxWidth: '800px',
        padding: '2rem',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-lg)'
      }}>
        <h3 style={{ marginBottom: '1rem' }}>How it works</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📤</div>
            <div style={{ fontWeight: '600' }}>Upload</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Upload your contract or paste text
            </div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🤖</div>
            <div style={{ fontWeight: '600' }}>Analyze</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              AI detects risky clauses instantly
            </div>
          </div>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
            <div style={{ fontWeight: '600' }}>Review</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Get risk scores and safer rewrites
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
