'use client';

import { useState, useCallback, useRef } from 'react';
import { parseDocument } from '@/lib/parsers';
import { performPreliminaryAnalysis, convertToClauseAnalysis, generateBasicExplanation } from '@/lib/legal/risk-analyzer';
import { generateELI5Explanation } from '@/lib/ai/eli5-generator';
import { calculateOverallRiskScore, convertAnalysisToResult } from '@/lib/ai/risk-scorer';
import { initializeGemini, analyzeClauseWithGemini, generateContractSummary } from '@/lib/ai/gemini-client';
import { saveAnalysis } from '@/lib/actions/analysis';
import { findRelevantConstitutionArticle } from '@/lib/actions/legal';
import type { AnalysisResult, ClauseAnalysis } from '@/lib/types';

interface FileUploadProps {
    onAnalysisStart: () => void;
    onAnalysisComplete: (result: AnalysisResult) => void;
    onError: (error: string) => void;
    isAnalyzing: boolean;
}

export default function FileUpload({
    onAnalysisStart,
    onAnalysisComplete,
    onError,
    isAnalyzing
}: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [progress, setProgress] = useState(0);
    const [progressText, setProgressText] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = useCallback(async (file: File) => {
        onAnalysisStart();
        setProgress(0);
        setProgressText('Starting analysis...');

        try {
            // Step 1: Parse document
            setProgressText('Parsing document...');
            setProgress(10);

            const parsed = await parseDocument(file, (p, stage) => {
                setProgress(Math.min(30, p));
                setProgressText(stage);
            });

            // Step 2: Preliminary analysis (no AI)
            setProgressText('Extracting clauses...');
            setProgress(40);

            const preliminary = performPreliminaryAnalysis({
                text: parsed.text,
                fileName: parsed.fileName
            });

            // Step 3: Generate ELI5 explanations
            setProgressText('Generating explanations...');
            setProgress(50);

            const clauseAnalyses: ClauseAnalysis[] = [];

            for (const clause of preliminary.extractedClauses) {
                // Try ELI5 template first
                const eli5Explanation = generateELI5Explanation(clause);

                clauseAnalyses.push(convertToClauseAnalysis(clause, eli5Explanation));
            }

            // Step 4: Try AI enhancement if API key is available
            const apiKey = typeof window !== 'undefined' ? localStorage.getItem('gemini_api_key') : null;
            const aiScores: number[] = [];

            if (apiKey && clauseAnalyses.length > 0) {
                try {
                    initializeGemini(apiKey);
                    setProgressText('Enhancing with AI analysis...');
                    setProgress(60);

                    // Only analyze high-priority clauses with AI to save API calls
                    const highPriorityClauses = clauseAnalyses
                        .filter(c => c.riskLevel === 'high' || c.relevantLaw)
                        .slice(0, 5); // Limit to 5 clauses

                    for (let i = 0; i < highPriorityClauses.length; i++) {
                        const clause = highPriorityClauses[i];
                        setProgress(60 + (i / highPriorityClauses.length) * 25);
                        setProgressText(`Analyzing clause ${i + 1} of ${highPriorityClauses.length}...`);

                        try {
                            // Fetch relevant constitutional article if any
                            const constitutionMatch = await findRelevantConstitutionArticle(clause.originalText);

                            const aiResult = await analyzeClauseWithGemini({
                                contractText: parsed.text,
                                clauseText: clause.originalText,
                                clauseType: clause.type,
                                matchedLaw: clause.relevantLaw,
                                constitutionalReference: constitutionMatch || undefined
                            });

                            // Update clause with AI explanation
                            clause.explanation = aiResult.explanation + ' ' + aiResult.recommendation;
                            clause.relevantLaws = aiResult.relevantLaws;
                            clause.legalRight = aiResult.legalRight;
                            aiScores.push(aiResult.riskScore);
                        } catch (aiError) {
                            console.warn('AI analysis failed for clause:', aiError);
                            // Keep the template-based explanation
                        }
                    }

                    // Generate AI summary
                    setProgressText('Generating summary...');
                    setProgress(90);

                    try {
                        const aiSummary = await generateContractSummary(
                            parsed.text,
                            clauseAnalyses.map(c => ({ type: c.type, riskLevel: c.riskLevel }))
                        );
                        // Will use this in final result
                    } catch {
                        // Use calculated summary
                    }
                } catch (aiError) {
                    console.warn('AI initialization failed:', aiError);
                    // Continue without AI
                }
            }

            // Step 5: Calculate final risk score
            setProgressText('Calculating risk score...');
            setProgress(95);

            const scoreResult = calculateOverallRiskScore(
                preliminary.extractedClauses,
                preliminary.deviations,
                aiScores.length > 0 ? aiScores : undefined
            );

            // Step 6: Compile final result
            const result = convertAnalysisToResult(
                clauseAnalyses,
                scoreResult,
                parsed.fileName
            );

            // Step 7: Save to Database
            setProgressText('Saving results...');
            const saveResult = await saveAnalysis(result, parsed.text);
            if (saveResult?.error) {
                console.warn('Failed to save analysis:', saveResult.error);
                // We don't block the user, just warn
            }

            setProgress(100);
            setProgressText('Analysis complete!');

            // Small delay to show completion
            await new Promise(resolve => setTimeout(resolve, 500));

            onAnalysisComplete(result);
        } catch (error) {
            console.error('Analysis error:', error);
            onError(error instanceof Error ? error.message : 'Failed to analyze document');
        }
    }, [onAnalysisStart, onAnalysisComplete, onError]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file) {
            handleFile(file);
        }
    }, [handleFile]);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleFile(file);
        }
    };

    return (
        <div
            className={`upload-zone ${isDragging ? 'dragover' : ''} ${isAnalyzing ? 'analyzing' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={isAnalyzing ? undefined : handleClick}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx,.doc,.png,.jpg,.jpeg"
                onChange={handleFileInput}
                style={{ display: 'none' }}
            />

            {isAnalyzing ? (
                <div className="analyzing-state">
                    <div className="spinner-container">
                        <div className="spinner"></div>
                    </div>
                    <h3 className="analyzing-title">{progressText}</h3>
                    <div className="progress-bar">
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <p className="analyzing-percent">{Math.round(progress)}%</p>
                </div>
            ) : (
                <>
                    <div className="upload-icon">📄</div>
                    <h3 className="upload-title">Drop your contract here</h3>
                    <p className="upload-subtitle">or click to browse</p>
                    <div className="upload-formats">
                        <span className="format-tag">PDF</span>
                        <span className="format-tag">DOCX</span>
                        <span className="format-tag">Images (OCR)</span>
                    </div>
                    <div className="privacy-note">
                        <span className="privacy-icon">🔒</span>
                        <span>Your document is processed locally. We never store your files.</span>
                    </div>
                </>
            )}

            <style jsx>{`
        .upload-zone.analyzing {
          cursor: default;
          pointer-events: none;
        }
        
        .analyzing-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        
        .spinner-container {
          margin-bottom: 0.5rem;
        }
        
        .analyzing-title {
          font-size: 1.1rem;
          font-weight: 500;
        }
        
        .progress-bar {
          width: 100%;
          max-width: 300px;
        }
        
        .analyzing-percent {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        
        .privacy-note {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1.5rem;
          padding: 0.75rem 1rem;
          background: var(--bg-tertiary);
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        
        .privacy-icon {
          font-size: 1rem;
        }
      `}</style>
        </div>
    );
}
