'use client';

import type { AnalysisResult } from '@/lib/types';
import RiskGauge from './RiskGauge';
import ClauseCard from './ClauseCard';

interface AnalysisResultsProps {
  result: AnalysisResult;
  onReset: () => void;
}

export default function AnalysisResults({ result, onReset }: AnalysisResultsProps) {
  const highRiskClauses = result.clauses.filter(c => c.riskLevel === 'high');
  const mediumRiskClauses = result.clauses.filter(c => c.riskLevel === 'medium');
  const lowRiskClauses = result.clauses.filter(c => c.riskLevel === 'low');

  return (
    <div className="analysis-results animate-fade-in">
      {/* Header */}
      <div className="results-header">
        <h2 className="results-title">Contract Analysis Results</h2>
        <button className="btn btn-secondary" onClick={onReset}>
          ← Analyze Another
        </button>
      </div>

      {/* Overview Card */}
      <div className={`overview-card ${result.companyAnalysis ? 'has-company-analysis' : ''}`}>
        <div className="overview-left">
          <RiskGauge score={result.overallScore} size={180} />
        </div>
        <div className="overview-right">
          <div className="overview-meta">
            <span className="document-name">📄 {result.documentName}</span>
            <span className="analysis-date">
              Analyzed: {new Date(result.analyzedAt).toLocaleString()}
            </span>
          </div>
          <p className="overview-summary">{result.summary}</p>

          {result.companyAnalysis && (
            <div className="company-verification-grid">
              <div className={`verification-item ${result.companyAnalysis.gstin?.isValid ? 'valid' : 'warning'}`}>
                <span className="icon">{result.companyAnalysis.gstin?.isValid ? '✅' : '❓'}</span>
                <div className="details">
                  <span className="label">GSTIN Check</span>
                  <span className="value">{result.companyAnalysis.gstin?.message || 'Not Found'}</span>
                </div>
              </div>
              <div className={`verification-item ${result.companyAnalysis.cin?.isValid ? 'valid' : 'neutral'}`}>
                <span className="icon">{result.companyAnalysis.cin?.isValid ? '✅' : 'ℹ️'}</span>
                <div className="details">
                  <span className="label">CIN Check</span>
                  <span className="value">{result.companyAnalysis.cin?.message || 'Not Found'}</span>
                </div>
              </div>
              <div className={`verification-item ${result.companyAnalysis.email?.isProfessional ? 'valid' : 'warning'}`}>
                <span className="icon">{result.companyAnalysis.email?.isProfessional ? '✅' : '⚠️'}</span>
                <div className="details">
                  <span className="label">Email Legitimacy</span>
                  <span className="value">{result.companyAnalysis.email?.message || 'Not Found'}</span>
                </div>
              </div>
            </div>
          )}

          <div className="overview-stats">
            <div className="stat">
              <span className="stat-value high">{highRiskClauses.length}</span>
              <span className="stat-label">High Risk</span>
            </div>
            <div className="stat">
              <span className="stat-value medium">{mediumRiskClauses.length}</span>
              <span className="stat-label">Medium Risk</span>
            </div>
            <div className="stat">
              <span className="stat-value low">{lowRiskClauses.length}</span>
              <span className="stat-label">Low Risk</span>
            </div>
          </div>
        </div>
      </div>

      {/* Clauses Section */}
      <div className="clauses-section">
        {highRiskClauses.length > 0 && (
          <div className="clause-group">
            <h3 className="clause-group-title">
              <span className="risk-dot high"></span>
              High Risk Clauses
            </h3>
            <div className="clause-list">
              {highRiskClauses.map((clause) => (
                <ClauseCard key={clause.id} clause={clause} />
              ))}
            </div>
          </div>
        )}

        {mediumRiskClauses.length > 0 && (
          <div className="clause-group">
            <h3 className="clause-group-title">
              <span className="risk-dot medium"></span>
              Medium Risk Clauses
            </h3>
            <div className="clause-list">
              {mediumRiskClauses.map((clause) => (
                <ClauseCard key={clause.id} clause={clause} />
              ))}
            </div>
          </div>
        )}

        {lowRiskClauses.length > 0 && (
          <div className="clause-group">
            <h3 className="clause-group-title">
              <span className="risk-dot low"></span>
              Low Risk Clauses
            </h3>
            <div className="clause-list">
              {lowRiskClauses.map((clause) => (
                <ClauseCard key={clause.id} clause={clause} />
              ))}
            </div>
          </div>
        )}

        {result.clauses.length === 0 && (
          <div className="no-clauses">
            <span className="no-clauses-icon">✓</span>
            <p>No concerning clauses detected in this contract.</p>
            <p className="no-clauses-note">
              This doesn't mean the contract is perfect. Always read the full document carefully.
            </p>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="disclaimer">
        <strong>⚠️ Disclaimer:</strong> This analysis is for educational purposes only and does not
        constitute legal advice. Always consult a qualified lawyer for important contracts.
      </div>

      <style jsx>{`
        .analysis-results {
          max-width: 900px;
          margin: 0 auto;
        }
        
        .results-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2rem;
        }
        
        .results-title {
          font-size: 1.75rem;
        }
        
        .overview-card {
          display: flex;
          gap: 2.5rem;
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          margin-bottom: 2rem;
        }
        
        .overview-left {
          flex-shrink: 0;
        }
        
        .overview-right {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .overview-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        
        .document-name {
          font-weight: 500;
          color: var(--text-primary);
        }
        
        .overview-summary {
          margin-bottom: 1.5rem;
          line-height: 1.7;
          color: var(--text-secondary);
        }
        
        .overview-stats {
          gap: 2rem;
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-subtle);
        }

        .company-verification-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
            background: rgba(0,0,0,0.03);
            padding: 1rem;
            border-radius: var(--radius-lg);
        }

        .verification-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .verification-item .icon {
            font-size: 1.25rem;
        }

        .verification-item .details {
            display: flex;
            flex-direction: column;
        }

        .verification-item .label {
            font-size: 0.75rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }

        .verification-item .value {
            font-size: 0.85rem;
            font-weight: 500;
        }

        .verification-item.valid .value { color: var(--success); }
        .verification-item.warning .value { color: var(--warning); }
        
        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .stat-value {
          font-size: 1.75rem;
          font-weight: 700;
        }
        
        .stat-value.high { color: var(--risk-high); }
        .stat-value.medium { color: var(--risk-medium); }
        .stat-value.low { color: var(--risk-low); }
        
        .stat-label {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        
        .clauses-section {
          margin-top: 2rem;
        }
        
        .clause-group {
          margin-bottom: 2rem;
        }
        
        .clause-group-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.1rem;
          margin-bottom: 1rem;
        }
        
        .risk-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }
        
        .risk-dot.high { background: var(--risk-high); }
        .risk-dot.medium { background: var(--risk-medium); }
        .risk-dot.low { background: var(--risk-low); }
        
        .clause-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .no-clauses {
          text-align: center;
          padding: 3rem;
          background: var(--bg-glass);
          border-radius: var(--radius-xl);
        }
        
        .no-clauses-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: var(--risk-low-bg);
          color: var(--risk-low);
          border-radius: 50%;
          font-size: 1.75rem;
          margin-bottom: 1rem;
        }
        
        .no-clauses-note {
          margin-top: 0.5rem;
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        
        .disclaimer {
          margin-top: 2rem;
          padding: 1rem 1.5rem;
          background: var(--risk-medium-bg);
          border: 1px solid rgba(245, 158, 11, 0.3);
          border-radius: var(--radius-lg);
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
          .overview-card {
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
          }
          
          .overview-right {
            text-align: center;
          }
          
          .overview-meta {
            justify-content: center;
          }
          
          .overview-stats {
            justify-content: center;
          }
          
          .results-header {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
