// Types for the Legal Sentinel application

export interface ClauseAnalysis {
    id: string;
    type: ClauseType;
    originalText: string;
    explanation: string;
    whatToDo: string;
    legalRight: string;
    riskLevel: RiskLevel;
    relevantLaw?: RelevantLaw;
    relevantLaws?: string;
    isExpanded?: boolean;
}

export interface ValidationResult {
    value: string;
    isValid: boolean;
    message: string;
}

export interface CompanyAnalysis {
    found: boolean;
    name?: string;
    gstin?: ValidationResult;
    cin?: ValidationResult;
    email?: {
        value: string;
        isProfessional: boolean;
        message: string;
    };
    trustScore: number;
}

export type ClauseType =
    | 'non_compete'
    | 'ip_transfer'
    | 'termination'
    | 'payment'
    | 'liability'
    | 'confidentiality'
    | 'jurisdiction'
    | 'indemnity'
    | 'other';

export type RiskLevel = 'low' | 'medium' | 'high';

export interface RelevantLaw {
    section: string;
    name: string;
    title: string;
    description: string;
    link?: string;
}

export interface AnalysisResult {
    overallScore: number;
    riskLevel: RiskLevel;
    summary: string;
    clauses: ClauseAnalysis[];
    companyAnalysis?: CompanyAnalysis;
    analyzedAt: Date;
    documentName: string;
}

export interface ParsedDocument {
    text: string;
    pageCount?: number;
    fileName: string;
    fileType: 'pdf' | 'docx' | 'image';
}

export interface LawReference {
    id: string;
    section: string;
    title: string;
    description: string;
    keywords: string[];
    patterns: RegExp[];
}

export const CLAUSE_TYPE_LABELS: Record<ClauseType, string> = {
    non_compete: 'Non-Compete',
    ip_transfer: 'IP Transfer',
    termination: 'Termination',
    payment: 'Payment Terms',
    liability: 'Liability',
    confidentiality: 'Confidentiality',
    jurisdiction: 'Jurisdiction',
    indemnity: 'Indemnity',
    other: 'Other'
};

export const CLAUSE_TYPE_ICONS: Record<ClauseType, string> = {
    non_compete: '🚫',
    ip_transfer: '💡',
    termination: '🔚',
    payment: '💰',
    liability: '⚠️',
    confidentiality: '🔒',
    jurisdiction: '⚖️',
    indemnity: '🛡️',
    other: '📋'
};
