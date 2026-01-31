// Main risk analyzer - orchestrates legal analysis

import type { ClauseAnalysis, RiskLevel, AnalysisResult } from '@/lib/types';
import { extractClauses, type ExtractedClause } from './clause-extractor';
import { findDeviations, type DeviationResult } from './template-comparator';
import { verifyCompanyDetails } from '@/lib/verification/company-validator';
import { INDIAN_CONTRACT_LAWS } from './indian-laws';

export interface RiskAnalysisInput {
    text: string;
    fileName: string;
}

export interface PreliminaryAnalysis {
    extractedClauses: ExtractedClause[];
    deviations: DeviationResult[];
    preliminaryRiskScore: number;
    riskLevel: RiskLevel;
    companyAnalysis: any; // Using explicit type would be better but keeping simple for now
}

export function performPreliminaryAnalysis(input: RiskAnalysisInput): PreliminaryAnalysis {
    // Extract clauses from the contract
    const extractedClauses = extractClauses(input.text);

    // Find deviations from fair template
    const deviations = findDeviations(input.text);

    // Calculate preliminary risk score
    const preliminaryRiskScore = calculatePreliminaryScore(extractedClauses, deviations);

    // Determine risk level
    const riskLevel = getRiskLevel(preliminaryRiskScore);

    // Verify Company Details
    const companyAnalysis = verifyCompanyDetails(input.text);

    return {
        extractedClauses,
        deviations,
        preliminaryRiskScore,
        riskLevel,
        companyAnalysis
    };
}

function calculatePreliminaryScore(
    clauses: ExtractedClause[],
    deviations: DeviationResult[]
): number {
    let score = 0;

    // Add points for red flags in clauses
    for (const clause of clauses) {
        if (clause.matchedRedFlags.length > 0) {
            score += clause.matchedRedFlags.length * 15;
        }
        if (clause.matchedLaw) {
            score += clause.matchedLaw.riskWeight * 2;
        }
    }

    // Add points for deviations
    for (const deviation of deviations) {
        switch (deviation.severity) {
            case 'high':
                score += 20;
                break;
            case 'medium':
                score += 10;
                break;
            case 'low':
                score += 5;
                break;
        }
    }

    // Cap at 100
    return Math.min(100, score);
}

function getRiskLevel(score: number): RiskLevel {
    if (score >= 60) return 'high';
    if (score >= 30) return 'medium';
    return 'low';
}

export function convertToClauseAnalysis(
    clause: ExtractedClause,
    eli5Result: { explanation: string; whatToDo: string; legalRight: string }
): ClauseAnalysis {
    // Determine risk level based on matched red flags and law risk weight
    let riskLevel: RiskLevel = 'low';
    if (clause.matchedRedFlags.length > 0 || (clause.matchedLaw?.riskWeight || 0) >= 8) {
        riskLevel = 'high';
    } else if (clause.matchedKeywords.length > 2 || (clause.matchedLaw?.riskWeight || 0) >= 5) {
        riskLevel = 'medium';
    }

    return {
        id: `clause_${clause.startIndex}`,
        type: clause.type,
        originalText: clause.text,
        explanation: eli5Result.explanation,
        whatToDo: eli5Result.whatToDo,
        legalRight: eli5Result.legalRight,
        riskLevel,
        relevantLaw: clause.matchedLaw ? {
            section: clause.matchedLaw.section,
            name: clause.matchedLaw.title,
            title: clause.matchedLaw.title,
            description: clause.matchedLaw.shortDescription,
            link: clause.matchedLaw.link
        } : undefined
    };
}

export function generateBasicExplanation(clause: ExtractedClause): string {
    if (clause.matchedLaw) {
        const law = clause.matchedLaw;

        if (clause.matchedRedFlags.length > 0) {
            return `This clause may violate ${law.section} of the Indian Contract Act, 1872. ${law.shortDescription}. Red flags detected: ${clause.matchedRedFlags.join('; ')}.`;
        }

        return `This clause relates to ${law.title}. ${law.shortDescription}. While not necessarily illegal, it warrants careful review.`;
    }

    if (clause.matchedKeywords.length > 0) {
        return `This clause contains terms related to ${clause.type.replace('_', ' ')}. Found keywords: ${clause.matchedKeywords.slice(0, 5).join(', ')}.`;
    }

    return `This clause is related to ${clause.type.replace('_', ' ')}. Review recommended.`;
}

export {
    extractClauses,
    findDeviations,
    INDIAN_CONTRACT_LAWS
};
