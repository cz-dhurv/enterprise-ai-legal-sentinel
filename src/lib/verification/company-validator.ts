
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

// Regex Patterns
const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const CIN_REGEX = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}PLC[0-9]{6}$/;
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;

// Public email domains to flag
const PUBLIC_DOMAINS = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'rediffmail.com'];

export function verifyCompanyDetails(text: string): CompanyAnalysis {
    const analysis: CompanyAnalysis = {
        found: false,
        trustScore: 0
    };

    // 1. Extract and Validate GSTIN
    // Look for patterns that look like GSTIN (15 chars, starts with digits)
    const gstinMatch = text.match(/\b\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}\b/);
    if (gstinMatch) {
        const value = gstinMatch[0];
        const isValid = GSTIN_REGEX.test(value);
        analysis.gstin = {
            value,
            isValid,
            message: isValid ? 'Valid GSTIN format' : 'Invalid GSTIN format'
        };
        analysis.found = true;
        if (isValid) analysis.trustScore += 40;
    }

    // 2. Extract and Validate CIN
    // Look for CIN-like patterns
    const cinMatch = text.match(/\b[LU]{1}\d{5}[A-Z]{2}\d{4}PLC\d{6}\b/i);
    if (cinMatch) {
        const value = cinMatch[0].toUpperCase();
        const isValid = CIN_REGEX.test(value);
        analysis.cin = {
            value,
            isValid,
            message: isValid ? 'Valid CIN format' : 'Invalid CIN format'
        };
        analysis.found = true;
        if (isValid) analysis.trustScore += 30;
    }

    // 3. Extract and Validate Email
    // Simple extraction of the first email found near keywords like "Email:", "Contact:", or in the header
    // We'll scan the first 1000 chars and last 1000 chars as contracts usually have details there
    const extractRegion = text.substring(0, 1000) + '\n' + text.substring(Math.max(0, text.length - 1000));
    const emailMatch = extractRegion.match(EMAIL_REGEX);

    if (emailMatch) {
        const email = emailMatch[0].toLowerCase();
        const domain = email.split('@')[1];
        const isProfessional = !PUBLIC_DOMAINS.includes(domain);

        analysis.email = {
            value: email,
            isProfessional,
            message: isProfessional ? 'Professional domain' : 'Public domain email (caution)'
        };

        if (isProfessional) analysis.trustScore += 20;
        else analysis.trustScore += 5; // Slight points for just having an email
    }

    // 4. Determine Trust Score
    // Cap at 100
    if (analysis.gstin?.isValid && analysis.email?.isProfessional) {
        analysis.trustScore = Math.max(analysis.trustScore, 80); // High confidence
    }

    analysis.trustScore = Math.min(100, analysis.trustScore);

    return analysis;
}
