// Google Gemini API client wrapper

import { GoogleGenerativeAI } from '@google/generative-ai';
import { INDIAN_CONSTITUTION_CONTEXT } from './legal-context';

let genAI: GoogleGenerativeAI | null = null;

export function initializeGemini(apiKey: string): void {
    genAI = new GoogleGenerativeAI(apiKey);
}

export function getGeminiClient(): GoogleGenerativeAI {
    if (!genAI) {
        throw new Error('Gemini API not initialized. Please provide an API key.');
    }
    return genAI;
}

export interface GeminiAnalysisRequest {
    contractText: string;
    clauseText: string;
    clauseType: string;
    matchedLaw?: {
        section: string;
        title: string;
        description: string;
    };
    constitutionalReference?: {
        section: string;
        title: string;
        description: string;
    };
}

export interface GeminiAnalysisResponse {
    explanation: string;
    riskScore: number;
    recommendation: string;
    relevantLaws: string;
    legalRight: string; // New field for specific rights explanation
}

const SYSTEM_PROMPT = `You are a LEGAL LAWYER representing the freelancer/contractor in India. You are their advocate and defender.
Your job is to PROTECT their interests, just like a real lawyer would.

YOUR KNOWLEDGE BASE (INDIAN LAW):
${INDIAN_CONSTITUTION_CONTEXT}

YOUR ROLE:
- You are ON THE SIDE of the freelancer - be their champion.
- Identify clauses that could harm or exploit them.
- Tell them EXACTLY what to say or do to protect themselves.
- CITING LAWS IS MANDATORY: You MUST cite specific Indian Acts, Sections, or Constitutional Articles that make a clause void, illegal, or unfair.
  - Example: "Violates Section 27, Indian Contract Act, 1872" instead of just "Contract Law".
  - Example: "Contrary to Article 19(1)(g), Constitution of India".
- Give them the confidence to negotiate or push back.

YOUR TONE:
- Be direct and assertive like a lawyer advising their client.
- Empower the freelancer with legal knowledge.`;


export async function analyzeClauseWithGemini(
    request: GeminiAnalysisRequest
): Promise<GeminiAnalysisResponse> {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `${SYSTEM_PROMPT}

Analyze this contract clause:

CLAUSE TYPE: ${request.clauseType}
${request.matchedLaw ? `RELEVANT STATUTORY LAW: ${request.matchedLaw.section} - ${request.matchedLaw.title}
LAW DESCRIPTION: ${request.matchedLaw.description}` : ''}

${request.constitutionalReference ? `RELEVANT CONSTITUTIONAL RIGHT: ${request.constitutionalReference.section} - ${request.constitutionalReference.title}
DESCRIPTION: ${request.constitutionalReference.description}
(NOTE: Constitutional rights override conflicting contract terms)` : ''}

CLAUSE TEXT:
"${request.clauseText}"

FULL CONTRACT CONTEXT (for reference):
${request.contractText.substring(0, 2000)}...

Please provide:
1. A simple explanation of what this clause means (2-3 sentences).
2. A risk score from 0-100 (0 = no risk, 100 = extremely risky/potentially illegal).
3. A practical recommendation (1-2 sentences).
4. RELEVANT LAWS: Specify the exact Indian Act/Section or Constitution Article this clause violates or relates to. 
   - DO NOT give generic headers like "IP Rights". 
   - DO NOT list the static law provided above unless it is the MOST precise citation.
   - If no specific law is violated, state "General Principles of Indian Contract Act, 1872".
5. YOUR LEGAL RIGHTS: Explain the specific legal right the freelancer has under Indian law that contradicts or limits this clause. Cite the specific Article/Section.
   - Example: "Under Section 27 of the Indian Contract Act, you have the right to practice any trade or profession."

Format your response as JSON:
{
  "explanation": "...",
  "riskScore": 0-100,
  "recommendation": "...",
  "relevantLaws": "Detailed citation here...",
  "legalRight": "Specific legal right explanation here..."
}`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
                explanation: parsed.explanation || 'Unable to analyze this clause.',
                riskScore: Math.min(100, Math.max(0, parsed.riskScore || 50)),
                recommendation: parsed.recommendation || 'Please consult a legal professional.',
                relevantLaws: parsed.relevantLaws || 'Indian Contract Act, 1872',
                legalRight: parsed.legalRight || 'You have the right to fair contract terms under Indian Law.'
            };
        }

        // Fallback if JSON parsing fails
        return {
            explanation: text.substring(0, 500),
            riskScore: 50,
            recommendation: 'Please consult a legal professional for detailed analysis.',
            relevantLaws: 'Indian Contract Act, 1872',
            legalRight: 'Consult a lawyer for specific legal rights.'
        };
    } catch (error) {
        console.error('Gemini API error:', error);
        throw new Error('Failed to analyze clause with AI. Please try again.');
    }
}

export async function generateContractSummary(
    contractText: string,
    analyzedClauses: { type: string; riskLevel: string }[]
): Promise<string> {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const highRiskCount = analyzedClauses.filter(c => c.riskLevel === 'high').length;
    const mediumRiskCount = analyzedClauses.filter(c => c.riskLevel === 'medium').length;

    const prompt = `${SYSTEM_PROMPT}

Summarize this contract analysis in 2-3 simple sentences for a freelancer:

CONTRACT OVERVIEW:
${contractText.substring(0, 1500)}...

ANALYSIS RESULTS:
- High-risk clauses found: ${highRiskCount}
- Medium-risk clauses found: ${mediumRiskCount}
- Total clauses analyzed: ${analyzedClauses.length}

Provide a brief, friendly summary that:
1. Mentions the main concerns (if any)
2. Gives an overall impression
3. Suggests next steps

Keep it under 100 words and use simple language.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini summary error:', error);
        return `Found ${highRiskCount} high-risk and ${mediumRiskCount} medium-risk clauses. Please review the detailed analysis below.`;
    }
}
