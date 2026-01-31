'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import FileUpload from '@/components/FileUpload';
import AnalysisResults from '@/components/AnalysisResults';
import { AnalysisResult } from '@/lib/types';

export default function Home() {
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleAnalysisComplete = (result: AnalysisResult) => {
        setAnalysisResult(result);
        setIsAnalyzing(false);
        setError(null);
    };

    const handleAnalysisStart = () => {
        setIsAnalyzing(true);
        setError(null);
    };

    const handleError = (errorMessage: string) => {
        setError(errorMessage);
        setIsAnalyzing(false);
    };

    const handleReset = () => {
        setAnalysisResult(null);
        setError(null);
    };

    return (
        <>
            <Header />
            <main>
                {/* Hero Section */}
                <section className="hero">
                    <div className="container">
                        <div className="hero-content animate-fade-in">
                            <div className="hero-badge">
                                <span className="hero-badge-icon">⚖️</span>
                                <span>Privacy-First Legal Analysis</span>
                            </div>
                            <h1 className="hero-title">
                                AI Legal Sentinel
                                <span className="text-gradient"> for India</span>
                            </h1>
                            <p className="hero-subtitle">
                                Protect yourself from predatory contract clauses. Our AI analyzes contracts
                                against Indian law and explains risks in simple language — all while keeping
                                your documents private.
                            </p>
                            <div className="hero-features">
                                <div className="hero-feature">
                                    <span className="hero-feature-icon">📄</span>
                                    <span>PDF & Word Support</span>
                                </div>
                                <div className="hero-feature">
                                    <span className="hero-feature-icon">🔒</span>
                                    <span>Client-Side Processing</span>
                                </div>
                                <div className="hero-feature">
                                    <span className="hero-feature-icon">🇮🇳</span>
                                    <span>Indian Law Focused</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Upload Section */}
                <section className="upload-section">
                    <div className="container">
                        {!analysisResult ? (
                            <div className="upload-wrapper animate-slide-up">
                                <FileUpload
                                    onAnalysisStart={handleAnalysisStart}
                                    onAnalysisComplete={handleAnalysisComplete}
                                    onError={handleError}
                                    isAnalyzing={isAnalyzing}
                                />
                                {error && (
                                    <div className="error-message">
                                        <span className="error-icon">⚠️</span>
                                        <span>{error}</span>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <AnalysisResults result={analysisResult} onReset={handleReset} />
                        )}
                    </div>
                </section>

                {/* Features Section */}
                {!analysisResult && (
                    <section className="features-section">
                        <div className="container">
                            <h2 className="section-title text-center">
                                How It <span className="text-gradient">Works</span>
                            </h2>
                            <div className="features-grid grid-3 mt-xl">
                                <div className="feature-card card">
                                    <div className="feature-icon">📤</div>
                                    <h3 className="feature-title">Upload Contract</h3>
                                    <p className="feature-description">
                                        Drop your PDF or Word contract. We support scanned documents with OCR too.
                                    </p>
                                </div>
                                <div className="feature-card card">
                                    <div className="feature-icon">🔍</div>
                                    <h3 className="feature-title">AI Analysis</h3>
                                    <p className="feature-description">
                                        Our AI scans for clauses that may violate Indian laws like Section 27 (Restraint of Trade).
                                    </p>
                                </div>
                                <div className="feature-card card">
                                    <div className="feature-icon">📊</div>
                                    <h3 className="feature-title">Risk Report</h3>
                                    <p className="feature-description">
                                        Get a clear risk score and plain-language explanations of problematic clauses.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Laws Section */}
                {!analysisResult && (
                    <section className="laws-section">
                        <div className="container">
                            <h2 className="section-title text-center">
                                Laws We <span className="text-gradient">Analyze</span>
                            </h2>
                            <div className="laws-grid grid-2 mt-xl">
                                <div className="law-card card">
                                    <div className="law-header">
                                        <span className="law-icon">⚠️</span>
                                        <h3>Section 27 - Restraint of Trade</h3>
                                    </div>
                                    <p className="text-secondary">
                                        Agreements in restraint of trade/profession are generally void.
                                        We detect overbroad non-compete clauses.
                                    </p>
                                </div>
                                <div className="law-card card">
                                    <div className="law-header">
                                        <span className="law-icon">🚫</span>
                                        <h3>Section 23 - Unlawful Consideration</h3>
                                    </div>
                                    <p className="text-secondary">
                                        Contracts with unlawful object or consideration are void.
                                        We flag clauses against public policy.
                                    </p>
                                </div>
                                <div className="law-card card">
                                    <div className="law-header">
                                        <span className="law-icon">⚖️</span>
                                        <h3>Section 28 - Restraint of Legal Proceedings</h3>
                                    </div>
                                    <p className="text-secondary">
                                        Agreements restricting legal action are void.
                                        We detect unfair arbitration or jurisdiction clauses.
                                    </p>
                                </div>
                                <div className="law-card card">
                                    <div className="law-header">
                                        <span className="law-icon">💼</span>
                                        <h3>Unfair IP Transfers</h3>
                                    </div>
                                    <p className="text-secondary">
                                        Overly broad IP assignment clauses can be exploitative.
                                        We highlight one-sided intellectual property terms.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p className="text-secondary text-center">
                        AI Legal Sentinel — For educational purposes. Not a substitute for professional legal advice.
                    </p>
                </div>
            </footer>

            <style jsx>{`
        .hero {
          padding: 6rem 0 4rem;
          text-align: center;
        }
        
        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }
        
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }
        
        .hero-badge-icon {
          font-size: 1.1rem;
        }
        
        .hero-title {
          margin-bottom: 1.5rem;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 2rem;
          line-height: 1.7;
        }
        
        .hero-features {
          display: flex;
          justify-content: center;
          gap: 2rem;
          flex-wrap: wrap;
        }
        
        .hero-feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
        
        .hero-feature-icon {
          font-size: 1.2rem;
        }
        
        .upload-section {
          padding: 2rem 0 4rem;
        }
        
        .upload-wrapper {
          max-width: 700px;
          margin: 0 auto;
        }
        
        .error-message {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.5rem;
          background: var(--risk-high-bg);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-lg);
          color: var(--risk-high);
          margin-top: 1rem;
        }
        
        .error-icon {
          font-size: 1.2rem;
        }
        
        .features-section,
        .laws-section {
          padding: 4rem 0;
        }
        
        .section-title {
          margin-bottom: 1rem;
        }
        
        .feature-card {
          text-align: center;
        }
        
        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        
        .feature-title {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }
        
        .feature-description {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
        
        .law-card {
          padding: 1.5rem;
        }
        
        .law-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        
        .law-icon {
          font-size: 1.5rem;
        }
        
        .footer {
          padding: 2rem 0;
          border-top: 1px solid var(--border-subtle);
          margin-top: 4rem;
        }
        
        @media (max-width: 768px) {
          .hero {
            padding: 4rem 0 2rem;
          }
          
          .hero-features {
            gap: 1rem;
          }
          
          .hero-feature {
            font-size: 0.85rem;
          }
        }
      `}</style>
        </>
    );
}
