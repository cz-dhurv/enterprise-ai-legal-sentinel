// Knowledge Base Storage - For managing custom laws and regulations
// Uses localStorage for persistence

export interface CustomLaw {
    id: string;
    section: string;
    title: string;
    description: string;
    fullText: string;
    keywords: string[];
    redFlags: string[];
    riskWeight: number;
    source: string;
    dateAdded: string;
    lastUpdated: string;
    isActive: boolean;
}

const STORAGE_KEY = 'legal_sentinel_knowledge_base';

export function getCustomLaws(): CustomLaw[] {
    if (typeof window === 'undefined') return [];

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    try {
        return JSON.parse(stored);
    } catch {
        return [];
    }
}

export function saveCustomLaw(law: Omit<CustomLaw, 'id' | 'dateAdded' | 'lastUpdated'>): CustomLaw {
    const laws = getCustomLaws();

    const newLaw: CustomLaw = {
        ...law,
        id: `custom_${Date.now()}`,
        dateAdded: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
    };

    laws.push(newLaw);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(laws));

    return newLaw;
}

export function updateCustomLaw(id: string, updates: Partial<CustomLaw>): CustomLaw | null {
    const laws = getCustomLaws();
    const index = laws.findIndex(l => l.id === id);

    if (index === -1) return null;

    laws[index] = {
        ...laws[index],
        ...updates,
        lastUpdated: new Date().toISOString()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(laws));
    return laws[index];
}

export function deleteCustomLaw(id: string): boolean {
    const laws = getCustomLaws();
    const filtered = laws.filter(l => l.id !== id);

    if (filtered.length === laws.length) return false;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
}

export function toggleLawActive(id: string): boolean {
    const laws = getCustomLaws();
    const law = laws.find(l => l.id === id);

    if (!law) return false;

    return updateCustomLaw(id, { isActive: !law.isActive }) !== null;
}

// Merge custom laws with built-in laws for analysis
export function getAllActiveLaws(): CustomLaw[] {
    return getCustomLaws().filter(l => l.isActive);
}

// Import laws from a JSON file
export function importLaws(jsonString: string): { imported: number; errors: string[] } {
    const errors: string[] = [];
    let imported = 0;

    try {
        const data = JSON.parse(jsonString);
        const lawsArray = Array.isArray(data) ? data : [data];

        for (const law of lawsArray) {
            try {
                if (!law.section || !law.title) {
                    errors.push(`Missing required fields (section, title) in: ${JSON.stringify(law).substring(0, 50)}...`);
                    continue;
                }

                saveCustomLaw({
                    section: law.section,
                    title: law.title,
                    description: law.description || '',
                    fullText: law.fullText || law.description || '',
                    keywords: law.keywords || [],
                    redFlags: law.redFlags || [],
                    riskWeight: law.riskWeight || 5,
                    source: law.source || 'Imported',
                    isActive: true
                });

                imported++;
            } catch (e) {
                errors.push(`Failed to import: ${e}`);
            }
        }
    } catch (e) {
        errors.push(`Invalid JSON format: ${e}`);
    }

    return { imported, errors };
}

// Export all laws to JSON
export function exportLaws(): string {
    return JSON.stringify(getCustomLaws(), null, 2);
}

// Sample/Default laws that can be imported
export const SAMPLE_LAWS: Omit<CustomLaw, 'id' | 'dateAdded' | 'lastUpdated'>[] = [
    {
        section: "Section 27",
        title: "Agreement in Restraint of Trade Void",
        description: "Every agreement by which any one is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void.",
        fullText: `Section 27 of the Indian Contract Act, 1872:

Every agreement by which any one is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void.

Exception 1.—Saving of agreement not to carry on business of which goodwill is sold. —One who sells the goodwill of a business may agree with the buyer to refrain from carrying on a similar business, within specified local limits, so long as the buyer, or any person deriving title to the goodwill from him, carries on a like business therein, provided that such limits appear to the Court reasonable, regard being had to the nature of the business.

Key Points for Freelancers:
- Non-compete clauses in employment/freelance contracts are generally VOID
- You cannot be stopped from working in your profession after the contract ends
- The only exception is if you sell your business/goodwill to someone`,
        keywords: ["non-compete", "restraint of trade", "cannot work", "prohibited from working", "competing business"],
        redFlags: ["shall not work for any competitor", "non-compete period of", "prohibited from working for"],
        riskWeight: 9,
        source: "Indian Contract Act, 1872",
        isActive: true
    },
    {
        section: "Section 23",
        title: "What Considerations and Objects are Lawful",
        description: "The consideration or object of an agreement is lawful unless it is forbidden by law, is fraudulent, involves injury, or is against public policy.",
        fullText: `Section 23 of the Indian Contract Act, 1872:

The consideration or object of an agreement is lawful, unless—
- it is forbidden by law; or
- is of such a nature that, if permitted, it would defeat the provisions of any law; or
- is fraudulent; or
- involves or implies injury to the person or property of another; or
- the Court regards it as immoral, or opposed to public policy.

In each of these cases, the consideration or object of an agreement is said to be unlawful. Every agreement of which the object or consideration is unlawful is void.`,
        keywords: ["unlawful", "forbidden by law", "fraudulent", "public policy", "void agreement"],
        redFlags: ["waive statutory rights", "bypass legal requirements", "forfeit legal protections"],
        riskWeight: 10,
        source: "Indian Contract Act, 1872",
        isActive: true
    },
    {
        section: "Section 28",
        title: "Agreements in Restraint of Legal Proceedings Void",
        description: "Agreements that restrict parties from enforcing their legal rights through courts are void.",
        fullText: `Section 28 of the Indian Contract Act, 1872:

Every agreement—
(a) by which any party thereto is restricted absolutely from enforcing his rights under or in respect of any contract, by the usual legal proceedings in the ordinary tribunals, or which limits the time within which he may thus enforce his rights; or
(b) which extinguishes the rights of any party thereto, or discharges any party thereto from any liability, under or in respect of any contract on the expiry of a specified period so as to restrict any party from enforcing his rights, is void to that extent.

Exception 1.—Saving of contract to refer to arbitration dispute that may arise.—This section shall not render illegal a contract, by which two or more persons agree that any dispute which may arise between them in respect of any subject or class of subjects shall be referred to arbitration.`,
        keywords: ["waive right to sue", "no legal proceedings", "exclusive jurisdiction", "bar legal action"],
        redFlags: ["waive right to court", "cannot sue", "bar all legal proceedings"],
        riskWeight: 8,
        source: "Indian Contract Act, 1872",
        isActive: true
    },
    {
        section: "IT Act Section 43A",
        title: "Compensation for Failure to Protect Data",
        description: "Body corporates must implement reasonable security practices for sensitive personal data.",
        fullText: `Section 43A of the Information Technology Act, 2000:

Where a body corporate, possessing, dealing or handling any sensitive personal data or information in a computer resource which it owns, controls or operates, is negligent in implementing and maintaining reasonable security practices and procedures and thereby causes wrongful loss or wrongful gain to any person, such body corporate shall be liable to pay damages by way of compensation to the person so affected.

Relevance for Freelancers:
- If you handle client's sensitive data, ensure proper security measures
- Clients cannot force you to accept unlimited liability for data breaches
- Both parties should have reasonable data protection clauses`,
        keywords: ["data protection", "sensitive data", "personal information", "security practices", "data breach"],
        redFlags: ["unlimited liability for data breach", "responsible for all data loss", "no limit on data liability"],
        riskWeight: 7,
        source: "Information Technology Act, 2000",
        isActive: true
    }
];
