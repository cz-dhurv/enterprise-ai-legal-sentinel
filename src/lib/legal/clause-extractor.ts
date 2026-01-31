// Clause extractor for contract analysis

import type { ClauseType } from '@/lib/types';
import { INDIAN_CONTRACT_LAWS, type IndianLaw } from './indian-laws';

export interface ExtractedClause {
    text: string;
    type: ClauseType;
    startIndex: number;
    endIndex: number;
    matchedLaw?: IndianLaw;
    matchedKeywords: string[];
    matchedRedFlags: string[];
    confidence: number; // 0-1
}

// Common patterns that indicate clause boundaries
const CLAUSE_BOUNDARY_PATTERNS = [
    /^\s*\d+\.\s+/gm,           // 1. 2. 3.
    /^\s*\d+\.\d+\s+/gm,        // 1.1 1.2
    /^\s*[a-z]\)\s+/gim,        // a) b) c)
    /^\s*\([a-z]\)\s+/gim,      // (a) (b) (c)
    /^\s*[ivxlc]+\.\s+/gim,     // i. ii. iii.
    /^\s*•\s+/gm,               // Bullet points
    /^\s*-\s+/gm,               // Dash lists
    /^(?:ARTICLE|SECTION|CLAUSE)\s+\d+/gim,
];

// Clause type detection based on keywords
const CLAUSE_TYPE_KEYWORDS: Record<ClauseType, string[]> = {
    non_compete: [
        'non-compete', 'non compete', 'restraint of trade', 'not work for competitor',
        'cannot work', 'shall not work', 'prohibited from working', 'competing business',
        'similar business', 'competing services', 'post-employment restriction'
    ],
    ip_transfer: [
        'intellectual property', 'IP rights', 'copyright', 'patent', 'trademark',
        'work product', 'work for hire', 'assignment of rights', 'ownership of work',
        'creative works', 'inventions', 'moral rights', 'license grant'
    ],
    termination: [
        'termination', 'terminate', 'end of contract', 'cancellation', 'cancel',
        'expiration', 'term of agreement', 'renewal', 'exit clause', 'wind up',
        'conclusion of services'
    ],
    payment: [
        'payment', 'compensation', 'fee', 'invoice', 'billing', 'remuneration',
        'salary', 'retainer', 'milestone payment', 'net 30', 'net 60',
        'payment terms', 'late payment', 'interest on delayed'
    ],
    liability: [
        'liability', 'limitation of liability', 'cap on damages', 'maximum liability',
        'damages', 'consequential damages', 'indirect damages', 'punitive damages',
        'exclude liability', 'limitation clause'
    ],
    confidentiality: [
        'confidential', 'confidentiality', 'non-disclosure', 'NDA', 'proprietary',
        'trade secret', 'secret information', 'classified', 'not disclose',
        'keep confidential', 'private information'
    ],
    jurisdiction: [
        'jurisdiction', 'governing law', 'applicable law', 'venue', 'forum',
        'arbitration', 'dispute resolution', 'court', 'tribunal', 'mediation',
        'legal proceedings', 'adjudication'
    ],
    indemnity: [
        'indemnify', 'indemnification', 'hold harmless', 'defend', 'reimburse',
        'indemnity', 'save harmless', 'protect from claims', 'bear costs'
    ],
    other: []
};

export function extractClauses(text: string): ExtractedClause[] {
    const clauses: ExtractedClause[] = [];

    // First, split text into potential clauses
    const potentialClauses = splitIntoClauses(text);

    for (const clause of potentialClauses) {
        // Analyze each clause
        const analyzedClause = analyzeClause(clause.text, clause.startIndex);
        if (analyzedClause) {
            clauses.push(analyzedClause);
        }
    }

    return clauses;
}

function splitIntoClauses(text: string): { text: string; startIndex: number }[] {
    const clauses: { text: string; startIndex: number }[] = [];

    // Split by paragraphs first
    const paragraphs = text.split(/\n\n+/);
    let currentIndex = 0;

    for (const paragraph of paragraphs) {
        const trimmed = paragraph.trim();
        if (trimmed.length > 50) { // Only consider substantial paragraphs
            clauses.push({
                text: trimmed,
                startIndex: currentIndex
            });
        }
        currentIndex += paragraph.length + 2; // Account for \n\n
    }

    return clauses;
}

function analyzeClause(text: string, startIndex: number): ExtractedClause | null {
    const lowerText = text.toLowerCase();

    // Determine clause type
    let bestType: ClauseType = 'other';
    let maxMatches = 0;

    for (const [type, keywords] of Object.entries(CLAUSE_TYPE_KEYWORDS)) {
        const matches = keywords.filter(kw => lowerText.includes(kw.toLowerCase())).length;
        if (matches > maxMatches) {
            maxMatches = matches;
            bestType = type as ClauseType;
        }
    }

    // Find matched laws and keywords
    const matchedKeywords: string[] = [];
    const matchedRedFlags: string[] = [];
    let matchedLaw: IndianLaw | undefined;
    let highestRiskWeight = 0;

    for (const law of INDIAN_CONTRACT_LAWS) {
        // Check keywords
        for (const keyword of law.keywords) {
            if (lowerText.includes(keyword.toLowerCase())) {
                matchedKeywords.push(keyword);
                if (law.riskWeight > highestRiskWeight) {
                    highestRiskWeight = law.riskWeight;
                    matchedLaw = law;
                }
            }
        }

        // Check red flags
        for (const redFlag of law.redFlags) {
            if (lowerText.includes(redFlag.toLowerCase())) {
                matchedRedFlags.push(redFlag);
                if (law.riskWeight > highestRiskWeight) {
                    highestRiskWeight = law.riskWeight;
                    matchedLaw = law;
                }
            }
        }
    }

    // Only return if we found something significant
    if (matchedKeywords.length === 0 && matchedRedFlags.length === 0 && bestType === 'other') {
        return null;
    }

    // Calculate confidence based on matches
    const confidence = Math.min(1, (matchedKeywords.length * 0.1 + matchedRedFlags.length * 0.2 + (maxMatches * 0.1)));

    return {
        text,
        type: bestType,
        startIndex,
        endIndex: startIndex + text.length,
        matchedLaw,
        matchedKeywords: [...new Set(matchedKeywords)],
        matchedRedFlags: [...new Set(matchedRedFlags)],
        confidence
    };
}

export function getHighRiskClauses(clauses: ExtractedClause[]): ExtractedClause[] {
    return clauses.filter(c => c.matchedRedFlags.length > 0 || (c.matchedLaw?.riskWeight || 0) >= 7);
}

export function getMediumRiskClauses(clauses: ExtractedClause[]): ExtractedClause[] {
    return clauses.filter(c =>
        c.matchedRedFlags.length === 0 &&
        c.matchedKeywords.length > 0 &&
        (c.matchedLaw?.riskWeight || 0) < 7
    );
}
