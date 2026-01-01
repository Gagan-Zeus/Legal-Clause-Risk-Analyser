import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AnalyzerPage from './components/AnalyzerPage';
import { analyzeDocument } from './utils/api';
import './styles/main.css';

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (input) => {
    setLoading(true);
    setError('');

    try {
      const analysisResult = await analyzeDocument(input);
      setResult(analysisResult);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setResult(null);
    setError('');
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <h2 style={{ marginTop: '2rem', color: 'var(--text-primary)' }}>
          Analyzing Contract...
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
          This may take a few moments. We're examining every clause for potential risks.
        </p>
        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'var(--bg-tertiary)',
          borderRadius: 'var(--radius-md)',
          maxWidth: '500px'
        }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <div style={{ marginBottom: '0.5rem' }}>✓ Segmenting clauses</div>
            <div style={{ marginBottom: '0.5rem' }}>✓ Detecting patterns</div>
            <div style={{ marginBottom: '0.5rem' }}>✓ Calculating risk scores</div>
            <div>✓ Generating rewrites...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="loading">
        <div style={{
          padding: '2rem',
          background: 'var(--risk-high-light)',
          border: '2px solid var(--risk-high)',
          borderRadius: 'var(--radius-lg)',
          maxWidth: '500px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
          <h2 style={{ color: 'var(--risk-high)', marginBottom: '1rem' }}>
            Analysis Failed
          </h2>
          <p style={{ color: 'var(--text-primary)', marginBottom: '2rem' }}>
            {error}
          </p>
          <button className="btn btn-primary" onClick={handleBack}>
            ← Try Again
          </button>
        </div>
      </div>
    );
  }

  if (result) {
    return <AnalyzerPage result={result} onBack={handleBack} />;
  }

  return (
    <div>
      <div className="header">
        <div className="container header-content">
          <div className="logo">
            <div className="logo-icon"></div>
            <span>Legal Clause Analyzer</span>
          </div>
        </div>
      </div>
      <div className="container">
        <LandingPage onAnalyze={handleAnalyze} />
      </div>
    </div>
  );
}

export default App;
