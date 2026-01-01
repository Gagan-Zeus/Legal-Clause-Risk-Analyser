import React, { useState } from 'react';

const ClauseCard = ({ clause }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getRiskColor = (level) => {
    switch (level) {
      case 'High':
        return 'risk-high';
      case 'Medium':
        return 'risk-medium';
      case 'Low':
        return 'risk-low';
      default:
        return 'risk-low';
    }
  };

  return (
    <div className="clause-card">
      <div
        className="clause-header"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="clause-title">
          <span>Clause {clause.clause_id}</span>
          <span className={`risk-badge ${getRiskColor(clause.risk_level)}`}>
            {clause.risk_level} Risk
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span
            className={`risk-score ${getRiskColor(clause.risk_level)}`}
            style={{ color: `var(--risk-${clause.risk_level.toLowerCase()})` }}
          >
            {clause.risk_score}
          </span>
          <span style={{ fontSize: '1.2rem', transition: 'transform 0.3s' }}>
            {isExpanded ? '▼' : '▶'}
          </span>
        </div>
      </div>

      {isExpanded && (
        <div className="clause-body">
          <div className="section">
            <div className="section-title">Original Clause</div>
            <div className="clause-text">{clause.clause_text}</div>
          </div>

          <div className="section">
            <div className="section-title">Risk Assessment</div>
            <p style={{ fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1rem' }}>
              {clause.explanation}
            </p>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem' }}>
              <div>
                <strong>Keyword Score:</strong> {clause.keyword_score}
              </div>
              <div>
                <strong>AI Score:</strong> {clause.llm_score}
              </div>
              <div>
                <strong>Heuristic Score:</strong> {clause.heuristic_score}
              </div>
              <div>
                <strong>Confidence:</strong> {(clause.confidence * 100).toFixed(0)}%
              </div>
            </div>
          </div>

          {clause.red_flags && clause.red_flags.length > 0 && (
            <div className="section">
              <div className="section-title">🚩 Red Flags Detected</div>
              <div className="red-flags">
                {clause.red_flags.map((flag, idx) => (
                  <span key={idx} className="flag-badge">
                    {flag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {clause.pattern_matches && clause.pattern_matches.length > 0 && (
            <div className="section">
              <div className="section-title">🔍 Pattern Matches</div>
              <div style={{ fontSize: '0.85rem' }}>
                {clause.pattern_matches.slice(0, 5).map((pattern, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.5rem',
                      background: 'var(--bg-tertiary)',
                      borderRadius: 'var(--radius-sm)',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <strong>{pattern.category}:</strong> {pattern.description}
                    <br />
                    <span style={{ color: 'var(--text-secondary)' }}>
                      Matched: "{pattern.matched_text}"
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {clause.key_terms && clause.key_terms.length > 0 && (
            <div className="section">
              <div className="section-title">Key Legal Terms</div>
              <div className="key-terms">
                {clause.key_terms.map((term, idx) => (
                  <span key={idx} className="term-badge">
                    {term}
                  </span>
                ))}
              </div>
            </div>
          )}

          {clause.suggested_rewrite && (
            <div className="rewrite-box">
              <div className="rewrite-title">Suggested Safer Rewrite</div>
              <div className="rewrite-text">{clause.suggested_rewrite}</div>
            </div>
          )}

          {clause.mitigation_suggestions && clause.mitigation_suggestions.length > 0 && (
            <div className="section" style={{ marginTop: '1rem' }}>
              <div className="section-title">Mitigation Suggestions</div>
              <ul style={{ paddingLeft: '1.5rem', fontSize: '0.9rem' }}>
                {clause.mitigation_suggestions.map((suggestion, idx) => (
                  <li key={idx} style={{ marginBottom: '0.5rem' }}>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div style={{
            marginTop: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-color)',
            fontSize: '0.8rem',
            color: 'var(--text-tertiary)'
          }}>
            Analysis completed in {clause.processing_time_ms?.toFixed(0)}ms
          </div>
        </div>
      )}
    </div>
  );
};

export default ClauseCard;
