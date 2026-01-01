import React from 'react';
import ClauseCard from './ClauseCard';

const AnalyzerPage = ({ result, onBack }) => {
  const { summary, clauses } = result;

  const handleExport = () => {
    // Create a JSON export
    const dataStr = JSON.stringify(result, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `risk-analysis-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Sort clauses by risk score
  const sortedClauses = [...clauses].sort((a, b) => b.risk_score - a.risk_score);

  return (
    <div className="analyzer">
      <div className="header">
        <div className="container header-content">
          <div className="logo">
            <div className="logo-icon"></div>
            <span>Legal Clause Analyzer</span>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-secondary" onClick={handleExport}>
              Export Results
            </button>
            <button className="btn btn-primary" onClick={onBack}>
              ← New Analysis
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div style={{ marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '0.5rem' }}>Analysis Complete</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            {result.document_name} • Analyzed {summary.total_clauses} clauses
          </p>
        </div>

        {/* Summary Statistics */}
        <div className="summary-stats">
          <div className="stat-card">
            <div className="stat-value">{summary.total_clauses}</div>
            <div className="stat-label">Total Clauses</div>
          </div>
          <div className="stat-card">
            <div
              className="stat-value"
              style={{ color: 'var(--risk-high)' }}
            >
              {summary.high_risk_count}
            </div>
            <div className="stat-label">High Risk</div>
          </div>
          <div className="stat-card">
            <div
              className="stat-value"
              style={{ color: 'var(--risk-medium)' }}
            >
              {summary.medium_risk_count}
            </div>
            <div className="stat-label">Medium Risk</div>
          </div>
          <div className="stat-card">
            <div
              className="stat-value"
              style={{ color: 'var(--risk-low)' }}
            >
              {summary.low_risk_count}
            </div>
            <div className="stat-label">Low Risk</div>
          </div>
        </div>

        {/* Overall Risk Score */}
        <div
          className="card"
          style={{
            marginBottom: '2rem',
            background: summary.average_risk_score >= 70
              ? 'var(--risk-high-light)'
              : summary.average_risk_score >= 40
              ? 'var(--risk-medium-light)'
              : 'var(--risk-low-light)',
          }}
        >
          <h3 style={{ marginBottom: '0.5rem' }}>
            Overall Risk Assessment
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                fontSize: '3rem',
                fontWeight: '700',
                color: summary.average_risk_score >= 70
                  ? 'var(--risk-high)'
                  : summary.average_risk_score >= 40
                  ? 'var(--risk-medium)'
                  : 'var(--risk-low)'
              }}
            >
              {summary.average_risk_score.toFixed(0)}
            </div>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>
                {summary.average_risk_score >= 70
                  ? 'High Risk'
                  : summary.average_risk_score >= 40
                  ? 'Medium Risk'
                  : 'Low Risk'}
              </div>
              <div style={{ color: 'var(--text-secondary)' }}>
                Average Risk Score
              </div>
            </div>
          </div>
        </div>

        {/* Clause Analysis */}
        <div className="analyzer-layout">
          {/* Left Panel - Contract Text */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">📄 Original Contract</div>
            </div>
            <div className="contract-text">
              {clauses.map((clause) => (
                <div
                  key={clause.clause_id}
                  style={{
                    marginBottom: '1.5rem',
                    paddingBottom: '1rem',
                    borderBottom: '1px solid var(--border-color)'
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.5rem'
                    }}
                  >
                    CLAUSE {clause.clause_id}
                    <span
                      className={`risk-badge ${
                        clause.risk_level === 'High'
                          ? 'risk-high'
                          : clause.risk_level === 'Medium'
                          ? 'risk-medium'
                          : 'risk-low'
                      }`}
                      style={{ marginLeft: '0.5rem' }}
                    >
                      {clause.risk_level}
                    </span>
                  </div>
                  <div>{clause.clause_text}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel - Risk Analysis */}
          <div className="panel">
            <div className="panel-header">
              <div className="panel-title">Risk Analysis</div>
            </div>
            <div>
              {sortedClauses.map((clause) => (
                <ClauseCard key={clause.clause_id} clause={clause} />
              ))}
            </div>
          </div>
        </div>

        {/* Footer Disclaimer */}
        <div
          style={{
            marginTop: '3rem',
            padding: '1.5rem',
            background: 'var(--bg-tertiary)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem'
          }}
        >
          <strong>Legal Disclaimer:</strong> This analysis is for informational
          purposes only and does not constitute legal advice. Always consult with a
          qualified attorney before making decisions based on this analysis.
        </div>
      </div>
    </div>
  );
};

export default AnalyzerPage;
