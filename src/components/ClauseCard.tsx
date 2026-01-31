'use client';

import { useState } from 'react';
import type { ClauseAnalysis } from '@/lib/types';
import { CLAUSE_TYPE_LABELS, CLAUSE_TYPE_ICONS } from '@/lib/types';

interface ClauseCardProps {
    clause: ClauseAnalysis;
}

export default function ClauseCard({ clause }: ClauseCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const getRiskColor = (level: string) => {
        switch (level) {
            case 'high': return 'var(--risk-high)';
            case 'medium': return 'var(--risk-medium)';
            default: return 'var(--risk-low)';
        }
    };

    const getRiskBg = (level: string) => {
        switch (level) {
            case 'high': return 'var(--risk-high-bg)';
            case 'medium': return 'var(--risk-medium-bg)';
            default: return 'var(--risk-low-bg)';
        }
    };

    return (
        <div className="clause-card">
            <div
                className="clause-header"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="clause-type">
                    <span className="clause-icon">{CLAUSE_TYPE_ICONS[clause.type]}</span>
                    <span>{CLAUSE_TYPE_LABELS[clause.type]}</span>
                </div>
                <div className="clause-header-right">
                    <span
                        className="badge"
                        style={{
                            background: getRiskBg(clause.riskLevel),
                            color: getRiskColor(clause.riskLevel)
                        }}
                    >
                        {clause.riskLevel.toUpperCase()}
                    </span>
                    <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
                        ▼
                    </span>
                </div>
            </div>

            {isExpanded && (
                <div className="clause-content">
                    {/* Original Clause */}
                    <div className="clause-section">
                        <div className="clause-section-title">📄 Original Clause</div>
                        <div className="clause-original">
                            {clause.originalText.length > 500
                                ? clause.originalText.substring(0, 500) + '...'
                                : clause.originalText
                            }
                        </div>
                    </div>

                    {/* What This Means */}
                    <div className="clause-section">
                        <div className="clause-section-title">💡 What This Means</div>
                        <div className="clause-explanation">
                            {clause.explanation}
                        </div>
                    </div>

                    {/* What You Should Do - NEW */}
                    <div className="clause-section">
                        <div className="clause-section-title action-title">🎯 What You Should Do</div>
                        <div className="clause-action">
                            {clause.whatToDo}
                        </div>
                    </div>

                    {/* Your Legal Rights - NEW */}
                    <div className="clause-section">
                        <div className="clause-section-title legal-title">⚖️ Your Legal Rights</div>
                        <div className="clause-legal-right">
                            {clause.legalRight}
                        </div>
                    </div>

                    {/* Relevant Law */}
                    {(clause.relevantLaws || clause.relevantLaw) && (
                        <div className="clause-section">
                            <div className="clause-section-title">📜 Relevant Law</div>

                            {/* AI Generated Law */}
                            {clause.relevantLaws ? (
                                <div className="clause-relevant-laws mb-2 font-medium text-indigo-700 bg-indigo-50 p-3 rounded border border-indigo-100">
                                    {clause.relevantLaws}
                                    <div className="mt-2">
                                        <a
                                            href={`https://indiankanoon.org/search/?formInput=${encodeURIComponent(clause.relevantLaws || '')}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-indigo-600 hover:text-indigo-800 underline flex items-center gap-1"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <span>Read full text on Indian Kanoon</span>
                                            <span>↗</span>
                                        </a>
                                    </div>
                                </div>
                            ) : clause.relevantLaw ? (
                                /* Static Law Match */
                                <>
                                    <div className="clause-law-ref">
                                        <span>📜</span>
                                        <span>{clause.relevantLaw.section}: {clause.relevantLaw.name}</span>
                                    </div>
                                    <p className="law-description">{clause.relevantLaw.description}</p>
                                    {clause.relevantLaw.link && (
                                        <div className="mt-2">
                                            <a
                                                href={clause.relevantLaw.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs text-indigo-600 hover:text-indigo-800 underline flex items-center gap-1"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <span>Read full text of {clause.relevantLaw.section}</span>
                                                <span>↗</span>
                                            </a>
                                        </div>
                                    )}
                                </>
                            ) : null}
                        </div>
                    )}
                </div>
            )}

            <style jsx>{`
        .clause-header-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .expand-icon {
          color: var(--text-muted);
          font-size: 0.75rem;
          transition: transform var(--transition-normal);
        }
        
        .expand-icon.expanded {
          transform: rotate(180deg);
        }
        
        .clause-icon {
          font-size: 1.1rem;
        }
        
        .clause-action {
          padding: var(--spacing-md);
          background: rgba(34, 197, 94, 0.1);
          border-left: 3px solid var(--risk-low);
          border-radius: 0 var(--radius-md) var(--radius-md) 0;
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-primary);
        }
        
        .clause-legal-right {
          padding: var(--spacing-md);
          background: rgba(99, 102, 241, 0.1);
          border-left: 3px solid var(--accent-primary);
          border-radius: 0 var(--radius-md) var(--radius-md) 0;
          font-size: 0.95rem;
          line-height: 1.7;
          color: var(--text-primary);
        }
        
        .action-title {
          color: var(--risk-low) !important;
        }
        
        .legal-title {
          color: var(--accent-primary-light) !important;
        }
        
        .law-description {
          margin-top: 0.5rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `}</style>
        </div>
    );
}
