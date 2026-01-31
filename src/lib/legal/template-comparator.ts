// Fair contract template for comparison

export interface FairTemplateClause {
    type: string;
    description: string;
    fairTerms: string[];
    unfairIndicators: string[];
}

export const FAIR_CONTRACT_TEMPLATE: FairTemplateClause[] = [
    {
        type: 'payment',
        description: 'Fair payment terms',
        fairTerms: [
            'Payment within 15-30 days of invoice',
            'Milestone-based payments for long projects',
            'Clear payment schedule upfront',
            'No arbitrary deductions',
            'Late payment interest clause'
        ],
        unfairIndicators: [
            'net 90', 'net 120', 'payment within 90 days',
            'payment at client sole discretion',
            'may withhold payment for any reason',
            'deduct from payment without notice'
        ]
    },
    {
        type: 'non_compete',
        description: 'Reasonable non-compete (if any)',
        fairTerms: [
            'No non-compete clause (ideal)',
            'Limited to specific clients worked with',
            'Limited to duration of engagement only',
            'Reasonable geographic limitation'
        ],
        unfairIndicators: [
            'cannot work for any competitor',
            'industry-wide restriction',
            'global non-compete',
            'period of 1 year or more',
            '2 years', '3 years', '5 years'
        ]
    },
    {
        type: 'ip_transfer',
        description: 'Fair intellectual property terms',
        fairTerms: [
            'IP transfers upon full payment only',
            'Pre-existing IP retained by creator',
            'License for specific project only',
            'Fair compensation for IP transfer',
            'Right to showcase work in portfolio'
        ],
        unfairIndicators: [
            'all intellectual property shall belong to company',
            'including pre-existing work',
            'waive moral rights',
            'perpetual, irrevocable, royalty-free',
            'work not for portfolio',
            'cannot display work'
        ]
    },
    {
        type: 'termination',
        description: 'Balanced termination rights',
        fairTerms: [
            'Either party can terminate with notice',
            'Reasonable notice period (14-30 days)',
            'Payment for work completed',
            'Clear handover process'
        ],
        unfairIndicators: [
            'company may terminate at any time',
            'contractor cannot terminate',
            'forfeit unpaid amounts upon termination',
            'termination penalty',
            'lock-in period'
        ]
    },
    {
        type: 'liability',
        description: 'Reasonable liability limits',
        fairTerms: [
            'Liability capped at contract value',
            'Mutual limitation of liability',
            'Exclusion of consequential damages for both parties',
            'Professional indemnity insurance accepted'
        ],
        unfairIndicators: [
            'unlimited liability',
            'liable for all damages',
            'including consequential damages',
            'liable for client losses',
            'one-sided liability'
        ]
    },
    {
        type: 'confidentiality',
        description: 'Reasonable confidentiality',
        fairTerms: [
            'Limited to truly confidential information',
            'Reasonable duration (1-2 years after project)',
            'Excludes publicly available information',
            'Mutual confidentiality obligations'
        ],
        unfairIndicators: [
            'perpetual confidentiality',
            'all information is confidential',
            'cannot mention client name',
            'one-sided NDA'
        ]
    },
    {
        type: 'jurisdiction',
        description: 'Fair dispute resolution',
        fairTerms: [
            'Indian jurisdiction',
            'Mediation before arbitration',
            'Reasonable arbitration location',
            'Each party bears own costs'
        ],
        unfairIndicators: [
            'exclusive jurisdiction in foreign country',
            'waive right to court',
            'binding arbitration in company location only',
            'loser pays all costs'
        ]
    }
];

export interface DeviationResult {
    clauseType: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
    fairAlternative: string;
    matchedText: string;
}

export function findDeviations(contractText: string): DeviationResult[] {
    const lowerText = contractText.toLowerCase();
    const deviations: DeviationResult[] = [];

    for (const template of FAIR_CONTRACT_TEMPLATE) {
        for (const indicator of template.unfairIndicators) {
            const lowerIndicator = indicator.toLowerCase();
            const index = lowerText.indexOf(lowerIndicator);

            if (index !== -1) {
                // Extract surrounding context
                const start = Math.max(0, index - 50);
                const end = Math.min(contractText.length, index + indicator.length + 50);
                const matchedText = contractText.substring(start, end);

                // Determine severity based on clause type
                let severity: 'low' | 'medium' | 'high' = 'medium';
                if (['non_compete', 'ip_transfer'].includes(template.type)) {
                    severity = 'high';
                } else if (['confidentiality'].includes(template.type)) {
                    severity = 'low';
                }

                deviations.push({
                    clauseType: template.type,
                    severity,
                    description: `Contract contains unfair ${template.description}`,
                    fairAlternative: template.fairTerms[0],
                    matchedText: `...${matchedText}...`
                });
            }
        }
    }

    // Remove duplicates
    const uniqueDeviations = deviations.reduce((acc, dev) => {
        const existing = acc.find(d => d.clauseType === dev.clauseType && d.description === dev.description);
        if (!existing) {
            acc.push(dev);
        }
        return acc;
    }, [] as DeviationResult[]);

    return uniqueDeviations;
}

export function getFairTemplateByType(type: string): FairTemplateClause | undefined {
    return FAIR_CONTRACT_TEMPLATE.find(t => t.type === type);
}
