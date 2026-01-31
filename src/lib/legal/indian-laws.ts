// Indian Contract Act, 1872 - Key provisions for contract analysis

import type { LawReference } from '@/lib/types';

export interface IndianLaw {
    id: string;
    section: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    keywords: string[];
    redFlags: string[];
    riskWeight: number; // 1-10, higher = more severe
    link: string;
}

export const INDIAN_CONTRACT_LAWS: IndianLaw[] = [
    {
        id: 'section_27',
        section: 'Section 27',
        title: 'Agreement in Restraint of Trade Void',
        shortDescription: 'Non-compete clauses are generally void in India',
        fullDescription: `Every agreement by which any one is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void. Exception: One who sells the goodwill of a business may agree with the buyer to refrain from carrying on a similar business, within specified local limits.`,
        keywords: [
            'non-compete', 'non compete', 'restraint of trade', 'not work for',
            'cannot work', 'shall not work', 'prohibited from working',
            'refrain from', 'not engage in', 'shall not engage',
            'competing business', 'competitor', 'similar business',
            'restriction on employment', 'post-employment', 'after termination',
            'cooling off period', 'garden leave'
        ],
        redFlags: [
            'prohibited from working for any competitor',
            'cannot engage in similar business',
            'shall not work in the same industry',
            'non-compete period of',
            'restricted from employment for'
        ],
        riskWeight: 9,
        link: 'https://indiankanoon.org/doc/1431516/'
    },
    {
        id: 'section_23',
        section: 'Section 23',
        title: 'What Considerations and Objects are Lawful',
        shortDescription: 'Contracts with unlawful object/consideration are void',
        fullDescription: `The consideration or object of an agreement is lawful unless: it is forbidden by law; it would defeat any law; it is fraudulent; it involves injury to person or property; the Court regards it as immoral or opposed to public policy.`,
        keywords: [
            'unlawful', 'illegal', 'forbidden', 'fraudulent',
            'public policy', 'immoral', 'injury', 'defeat of law',
            'criminal', 'illegal consideration', 'void ab initio'
        ],
        redFlags: [
            'waive all legal rights',
            'forfeit statutory benefits',
            'circumvent applicable laws'
        ],
        riskWeight: 10,
        link: 'https://indiankanoon.org/doc/1625889/'
    },
    {
        id: 'section_28',
        section: 'Section 28',
        title: 'Agreements in Restraint of Legal Proceedings Void',
        shortDescription: 'Cannot bar access to courts or limit legal remedies',
        fullDescription: `Every agreement which absolutely bars any party from enforcing legal rights through legal proceedings, or limits the time for enforcement, is void. Exception: Contracts may require arbitration, but cannot completely bar legal remedies.`,
        keywords: [
            'waive right to sue', 'bar legal proceedings', 'no legal action',
            'exclusive jurisdiction', 'mandatory arbitration', 'forfeit rights',
            'limitation of action', 'time bar', 'statute of limitations',
            'no court proceedings', 'binding arbitration only'
        ],
        redFlags: [
            'agrees not to sue',
            'waives right to legal action',
            'exclusive jurisdiction in foreign country',
            'must resolve disputes only through',
            'forever bars'
        ],
        riskWeight: 8,
        link: 'https://indiankanoon.org/doc/1457199/'
    },
    {
        id: 'section_16',
        section: 'Section 16',
        title: 'Undue Influence',
        shortDescription: 'Contracts obtained through dominance are voidable',
        fullDescription: `A contract is said to be induced by undue influence where one party is in a position to dominate the will of the other and uses that position to obtain an unfair advantage.`,
        keywords: [
            'undue influence', 'dominant position', 'unfair advantage',
            'take it or leave it', 'non-negotiable', 'standard terms',
            'adhesion contract', 'no modification allowed'
        ],
        redFlags: [
            'terms are non-negotiable',
            'accept as-is or decline',
            'company reserves sole discretion',
            'party has no right to modify'
        ],
        riskWeight: 6,
        link: 'https://indiankanoon.org/doc/816154/'
    },
    {
        id: 'ip_transfer',
        section: 'IP Rights',
        title: 'Intellectual Property Transfer',
        shortDescription: 'Overly broad IP assignment may be exploitative',
        fullDescription: `While IP transfer clauses are legal, clauses that claim ownership of all work (including pre-existing and unrelated work), or that claim IP rights without fair compensation, may be considered unconscionable.`,
        keywords: [
            'intellectual property', 'IP', 'copyright', 'patent',
            'work product', 'work for hire', 'assignment of rights',
            'all rights', 'perpetual license', 'irrevocable',
            'transfer of ownership', 'moral rights waiver',
            'invention assignment', 'creative works'
        ],
        redFlags: [
            'all intellectual property shall belong to',
            'assigns all rights, title, and interest',
            'including pre-existing work',
            'includes work created outside of engagement',
            'perpetual, irrevocable, royalty-free',
            'waives moral rights'
        ],
        riskWeight: 7,
        link: 'https://indiankanoon.org/search/?formInput=intellectual%20property%20transfer%20law%20india'
    },
    {
        id: 'unfair_indemnity',
        section: 'Indemnity',
        title: 'Unfair Indemnification',
        shortDescription: 'One-sided indemnity clauses can be exploitative',
        fullDescription: `While indemnification clauses are common, clauses that require one party to indemnify for the other party's negligence or willful misconduct, or that have no caps on liability, may be considered unfair.`,
        keywords: [
            'indemnify', 'hold harmless', 'defend', 'indemnification',
            'reimburse', 'liability', 'gross negligence', 'willful misconduct',
            'unlimited liability', 'all damages', 'consequential damages'
        ],
        redFlags: [
            'indemnify for any and all claims',
            'unlimited liability',
            'regardless of negligence',
            'including gross negligence or willful misconduct',
            'no cap on damages'
        ],
        riskWeight: 7,
        link: 'https://indiankanoon.org/doc/171398/'
    },
    {
        id: 'unfair_termination',
        section: 'Termination',
        title: 'Unfair Termination Rights',
        shortDescription: 'One-sided termination clauses favor only one party',
        fullDescription: `Termination clauses should provide balanced rights. Clauses that allow only one party to terminate at will, or that impose heavy penalties on one party for termination, may be unfair.`,
        keywords: [
            'termination', 'terminate', 'end of contract', 'cancel',
            'at will', 'without cause', 'without notice',
            'termination fee', 'early termination penalty',
            'exit clause', 'lock-in period'
        ],
        redFlags: [
            'may terminate at any time without cause',
            'contractor cannot terminate',
            'termination penalty of',
            'lock-in period of',
            'forfeit all unpaid amounts upon termination'
        ],
        riskWeight: 6,
        link: 'https://indiankanoon.org/search/?formInput=unfair%20termination%20contract%20india'
    },
    {
        id: 'unfair_payment',
        section: 'Payment',
        title: 'Unfair Payment Terms',
        shortDescription: 'Excessively delayed or conditional payments',
        fullDescription: `Payment terms that excessively delay payment, impose unreasonable conditions, or allow for arbitrary deductions may be exploitative to freelancers and small businesses.`,
        keywords: [
            'payment', 'compensation', 'fee', 'invoice',
            'net 90', 'net 120', 'upon completion',
            'satisfaction', 'deduction', 'withhold',
            'retainer', 'milestone', 'delayed payment'
        ],
        redFlags: [
            'payment within 90 days',
            'payment within 120 days',
            'payment upon client satisfaction',
            'may withhold payment',
            'may deduct from payment',
            'no payment for rejected work'
        ],
        riskWeight: 6,
        link: 'https://indiankanoon.org/search/?formInput=delayed%20payment%20msme%20act'
    }
];

export function getLawById(id: string): IndianLaw | undefined {
    return INDIAN_CONTRACT_LAWS.find(law => law.id === id);
}

export function getLawBySection(section: string): IndianLaw | undefined {
    return INDIAN_CONTRACT_LAWS.find(law =>
        law.section.toLowerCase() === section.toLowerCase()
    );
}

export function getAllKeywords(): string[] {
    return INDIAN_CONTRACT_LAWS.flatMap(law => law.keywords);
}

export function getAllRedFlags(): { lawId: string; pattern: string }[] {
    return INDIAN_CONTRACT_LAWS.flatMap(law =>
        law.redFlags.map(pattern => ({ lawId: law.id, pattern }))
    );
}
