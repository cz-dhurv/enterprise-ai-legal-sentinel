// Risk scorer for overall contract analysis

import type { RiskLevel, ClauseAnalysis } from '@/lib/types';
import type { ExtractedClause } from '@/lib/legal/clause-extractor';
import type { DeviationResult } from '@/lib/legal/template-comparator';

export interface RiskBreakdown {
    category: string;
    score: number;
    maxScore: number;
    description: string;
}

export interface RiskScoreResult {
    overallScore: number;
    riskLevel: RiskLevel;
    breakdown: RiskBreakdown[];
    summary: string;
}

// Risk weights for different clause types
const CLAUSE_TYPE_WEIGHTS: Record<string, number> = {
    non_compete: 25,      // High weight - often illegal in India
    ip_transfer: 20,      // High weight - can be exploitative
    jurisdiction: 15,     // Medium-high - affects dispute resolution
    indemnity: 15,        // Medium-high - can have financial impact
    termination: 10,      // Medium - affects flexibility
    payment: 10,          // Medium - affects cash flow
    liability: 10,        // Medium - caps exposure
    confidentiality: 5,   // Lower - usually okay
    other: 5
};

// Risk multipliers based on severity
const SEVERITY_MULTIPLIERS = {
    red_flag: 1.5,
    keyword_match: 1.0,
    deviation: 1.2
};

export function calculateOverallRiskScore(
    clauses: ExtractedClause[],
    deviations: DeviationResult[],
    aiScores?: number[]
): RiskScoreResult {
    const breakdown: RiskBreakdown[] = [];
    let totalScore = 0;

    // Group clauses by type
    const clausesByType = clauses.reduce((acc, clause) => {
        acc[clause.type] = acc[clause.type] || [];
        acc[clause.type].push(clause);
        return acc;
    }, {} as Record<string, ExtractedClause[]>);

    // Calculate score for each clause type
    for (const [type, typeClauses] of Object.entries(clausesByType)) {
        const maxWeight = CLAUSE_TYPE_WEIGHTS[type] || CLAUSE_TYPE_WEIGHTS.other;
        let typeScore = 0;

        for (const clause of typeClauses) {
            // Base score for having the clause
            let clauseScore = 5;

            // Add for red flags
            clauseScore += clause.matchedRedFlags.length * 10 * SEVERITY_MULTIPLIERS.red_flag;

            // Add for keywords
            clauseScore += clause.matchedKeywords.length * 2 * SEVERITY_MULTIPLIERS.keyword_match;

            // Add for law match risk weight
            if (clause.matchedLaw) {
                clauseScore += clause.matchedLaw.riskWeight * 2;
            }

            typeScore += clauseScore;
        }

        // Cap at max weight for this type
        const cappedScore = Math.min(maxWeight, typeScore);

        if (cappedScore > 0) {
            breakdown.push({
                category: formatClauseType(type),
                score: Math.round(cappedScore),
                maxScore: maxWeight,
                description: getTypeDescription(type, typeClauses)
            });

            totalScore += cappedScore;
        }
    }

    // Add deviation scores
    if (deviations.length > 0) {
        let deviationScore = 0;
        for (const deviation of deviations) {
            switch (deviation.severity) {
                case 'high':
                    deviationScore += 15;
                    break;
                case 'medium':
                    deviationScore += 8;
                    break;
                case 'low':
                    deviationScore += 3;
                    break;
            }
        }

        const cappedDeviationScore = Math.min(20, deviationScore);
        breakdown.push({
            category: 'Template Deviations',
            score: Math.round(cappedDeviationScore),
            maxScore: 20,
            description: `${deviations.length} deviations from fair contract standards`
        });

        totalScore += cappedDeviationScore;
    }

    // Incorporate AI scores if available
    if (aiScores && aiScores.length > 0) {
        const avgAiScore = aiScores.reduce((a, b) => a + b, 0) / aiScores.length;
        // Blend with calculated score (70% calculated, 30% AI)
        totalScore = totalScore * 0.7 + avgAiScore * 0.3;
    }

    // Normalize to 0-100
    const normalizedScore = Math.min(100, Math.round(totalScore));

    return {
        overallScore: normalizedScore,
        riskLevel: getRiskLevel(normalizedScore),
        breakdown: breakdown.sort((a, b) => b.score - a.score),
        summary: generateSummary(normalizedScore, breakdown)
    };
}

function getRiskLevel(score: number): RiskLevel {
    if (score >= 60) return 'high';
    if (score >= 30) return 'medium';
    return 'low';
}

function formatClauseType(type: string): string {
    return type
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function getTypeDescription(type: string, clauses: ExtractedClause[]): string {
    const redFlagCount = clauses.reduce((sum, c) => sum + c.matchedRedFlags.length, 0);

    if (redFlagCount > 0) {
        return `${redFlagCount} red flag(s) detected`;
    }

    return `${clauses.length} clause(s) require attention`;
}

function generateSummary(score: number, breakdown: RiskBreakdown[]): string {
    if (score >= 70) {
        return 'This contract contains several concerning clauses that may be unfair or potentially void under Indian law. We strongly recommend consulting a lawyer before signing.';
    }

    if (score >= 50) {
        return 'This contract has some significant issues that should be addressed. Consider negotiating the highlighted clauses or seeking legal advice.';
    }

    if (score >= 30) {
        return 'This contract has a few areas of concern, but they are relatively moderate. Review the flagged clauses and consider negotiating if possible.';
    }

    if (score >= 15) {
        return 'This contract appears mostly fair with minor concerns. The flagged items are worth reviewing but are not major red flags.';
    }

    return 'This contract appears to be fairly standard with no major issues detected. However, always read the full contract carefully before signing.';
}

export function convertAnalysisToResult(
    clauses: ClauseAnalysis[],
    scoreResult: RiskScoreResult,
    fileName: string
): {
    overallScore: number;
    riskLevel: RiskLevel;
    summary: string;
    clauses: ClauseAnalysis[];
    analyzedAt: Date;
    documentName: string;
} {
    return {
        overallScore: scoreResult.overallScore,
        riskLevel: scoreResult.riskLevel,
        summary: scoreResult.summary,
        clauses,
        analyzedAt: new Date(),
        documentName: fileName
    };
}
