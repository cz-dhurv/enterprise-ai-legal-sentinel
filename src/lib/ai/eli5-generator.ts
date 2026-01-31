// ELI5 (Explain Like I'm 5) Generator for legal clauses
// Now includes actionable recommendations and legal alternatives

import type { ClauseType } from '@/lib/types';
import type { ExtractedClause } from '@/lib/legal/clause-extractor';

export interface ELI5Result {
    explanation: string;
    whatToDo: string;
    legalRight: string;
}

// Pre-defined simple explanations with recommendations for common clause patterns
const ELI5_TEMPLATES: Record<string, {
    pattern: string;
    explanation: string;
    whatToDo: string;
    legalRight: string;
}[]> = {
    non_compete: [
        {
            pattern: 'cannot work for any competitor',
            explanation: "This says you can't work for any company that competes with them. In India, this is usually not enforceable because Section 27 of the Contract Act says you can't stop someone from working.",
            whatToDo: "✅ You can safely push back on this clause. Ask to remove it entirely, or limit it to not soliciting their specific clients during the contract period only.",
            legalRight: "Under Section 27 of the Indian Contract Act, 1872, any agreement that restrains you from practicing your profession is VOID. You have the right to work for anyone after the contract ends."
        },
        {
            pattern: 'shall not engage in similar business',
            explanation: "They're trying to stop you from doing similar work elsewhere. This is almost always illegal in India under Section 27.",
            whatToDo: "✅ Tell them: 'Non-compete clauses are void under Section 27 of the Indian Contract Act. I request this clause be removed.' Most companies will comply.",
            legalRight: "Indian law protects your fundamental right to earn a livelihood. Courts have consistently struck down such clauses."
        },
        {
            pattern: 'non-compete period of',
            explanation: "They want you to wait before working for competitors. Any such restriction is generally void in India, so you can likely ignore this.",
            whatToDo: "✅ Request removal. If they insist, you can sign but know that this clause is likely unenforceable in Indian courts. Keep written communication as evidence.",
            legalRight: "Post-employment non-competes are void in India. The only exception is if you're selling a business (Section 27 exception)."
        },
        {
            pattern: 'prohibited from working',
            explanation: "This clause tries to restrict your freedom to work. Indian law (Section 27) says agreements that stop you from working are void.",
            whatToDo: "✅ Negotiate for removal. Alternative: Accept a narrower 'non-solicitation' clause that only prevents you from taking their existing clients.",
            legalRight: "You have a constitutional right to practice any profession. Blanket work restrictions are unenforceable."
        }
    ],
    ip_transfer: [
        {
            pattern: 'all intellectual property shall belong to',
            explanation: "This means everything you create while working for them becomes theirs. While legal, make sure you're being paid fairly for it.",
            whatToDo: "✅ Negotiate: (1) Retain rights to pre-existing work, (2) Get portfolio rights, (3) Ensure IP transfers only after full payment, (4) Ask for higher compensation if giving up all rights.",
            legalRight: "IP transfer is legal IF you consent and are compensated. You can negotiate: 'IP transfers upon receipt of full payment' to protect yourself."
        },
        {
            pattern: 'waive moral rights',
            explanation: "They're asking you to give up your right to be credited as the creator. This is concerning - you should usually keep your right to attribution.",
            whatToDo: "⚠️ Push back: 'I wish to retain moral rights for attribution purposes.' At minimum, negotiate the right to display work in your portfolio.",
            legalRight: "Under the Copyright Act, moral rights include the right to be identified as the author. While waivable, it's not standard practice to waive them completely."
        },
        {
            pattern: 'including pre-existing work',
            explanation: "Warning! They're claiming ownership of work you created BEFORE this contract. This is unfair and you should push back on this.",
            whatToDo: "🚨 DO NOT SIGN without changing this. Add: 'This clause excludes all pre-existing work, tools, and methodologies developed prior to this agreement.'",
            legalRight: "They have NO legal right to your pre-existing work. This clause, if signed, could be challenged as unconscionable."
        },
        {
            pattern: 'perpetual, irrevocable',
            explanation: "They want permanent, forever rights to your work with no way to take it back. Make sure the payment reflects this.",
            whatToDo: "✅ If accepting, ensure compensation is significantly higher (2-3x typical rate). Or negotiate: 'Perpetual license granted upon full payment of all dues.'",
            legalRight: "Perpetual licenses are legal but should be compensated appropriately. You can negotiate time-limited exclusive licenses instead."
        }
    ],
    termination: [
        {
            pattern: 'company may terminate at any time',
            explanation: "They can end the contract whenever they want, but can you? Check if this right is mutual. If not, this is one-sided.",
            whatToDo: "✅ Request: 'Both parties shall have equal termination rights with X days notice.' Mutual rights are standard and fair.",
            legalRight: "Contracts should have mutual termination rights. One-sided termination clauses may be challenged as unconscionable."
        },
        {
            pattern: 'forfeit unpaid amounts',
            explanation: "If the contract ends, you might lose money you've earned. This is unfair - you should always be paid for work completed.",
            whatToDo: "🚨 Change to: 'Upon termination, payment shall be made for all work completed up to the termination date within 15 days.'",
            legalRight: "You have a legal right to be paid for work already performed. Forfeiture of earned wages is against public policy."
        },
        {
            pattern: 'lock-in period',
            explanation: "You're locked into this contract for a fixed time and can't leave easily. Make sure the period is reasonable.",
            whatToDo: "✅ Negotiate shorter lock-in (1-3 months max) or add: 'Either party may exit lock-in with 30 days notice and payment of reasonable compensation.'",
            legalRight: "Lock-ins over 1 year may be challenged. You cannot be forced to work against your will (Article 23 of Constitution)."
        }
    ],
    payment: [
        {
            pattern: 'net 90',
            explanation: "They'll pay you 90 days after you invoice. That's 3 months! Normal is 15-30 days. This delay can hurt your cash flow.",
            whatToDo: "✅ Counter with: 'Payment within 30 days of invoice submission, with 1.5% monthly interest on delayed payments.'",
            legalRight: "Standard payment terms are 15-30 days. You can negotiate late payment interest. Consider asking for milestone payments or advance."
        },
        {
            pattern: 'net 120',
            explanation: "Payment in 120 days (4 months!) is excessively long. Most standard contracts pay within 30 days.",
            whatToDo: "🚨 Strongly negotiate: 'Net 30 days' or request 50% advance + 50% on delivery. This term is predatory for freelancers.",
            legalRight: "There's no law mandating payment terms, but unreasonably long payment periods can be challenged as unconscionable."
        },
        {
            pattern: 'payment at client satisfaction',
            explanation: "They only pay if they're 'satisfied'. This is vague and risky - they could refuse payment for subjective reasons.",
            whatToDo: "🚨 Replace with: 'Payment upon completion of deliverables as specified in Scope of Work. Client may request up to 2 rounds of revisions.'",
            legalRight: "Subjective satisfaction clauses are risky. Courts generally require 'reasonable satisfaction' but proving it is costly."
        },
        {
            pattern: 'may withhold payment',
            explanation: "They can hold back your payment. Make sure there are clear, limited reasons for this and it's not unlimited.",
            whatToDo: "✅ Specify: 'Payment may only be withheld for documented material breach, with written notice and 7-day cure period.'",
            legalRight: "Arbitrary withholding of payment can be challenged. You're entitled to payment for work performed."
        }
    ],
    jurisdiction: [
        {
            pattern: 'exclusive jurisdiction in foreign',
            explanation: "If there's a dispute, you'd have to go to courts in another country. This is expensive and unfair. Push for Indian jurisdiction.",
            whatToDo: "🚨 Insist: 'Disputes shall be subject to exclusive jurisdiction of courts in [Your City], India.' This is non-negotiable for your protection.",
            legalRight: "You have the right to access Indian courts. Foreign jurisdiction clauses can make justice practically inaccessible."
        },
        {
            pattern: 'waive right to court',
            explanation: "They're asking you to give up your right to go to court. Under Section 28, this may be void in India.",
            whatToDo: "✅ Push back: 'This clause is void under Section 28 of the Indian Contract Act.' Request removal or arbitration in India.",
            legalRight: "Section 28 makes agreements that absolutely restrict legal proceedings VOID. You cannot completely waive court access."
        },
        {
            pattern: 'binding arbitration only',
            explanation: "All disputes go to arbitration, not court. This can be okay, but check if the arbitration location and costs are fair.",
            whatToDo: "✅ Ensure: (1) Arbitration in India, (2) Under a recognized body like SIAC/ICADR, (3) Costs shared equally or paid by company.",
            legalRight: "Arbitration is valid but must be fair. One-sided arbitration in expensive foreign venues may be challenged."
        }
    ],
    indemnity: [
        {
            pattern: 'indemnify for any and all',
            explanation: "You're agreeing to cover ALL their losses, even if it's their fault. This is very broad - try to limit it to your mistakes only.",
            whatToDo: "✅ Limit to: 'Contractor indemnifies only for claims arising directly from contractor's gross negligence or willful misconduct.'",
            legalRight: "Indemnity for another party's negligence can be challenged as unconscionable. Standard practice limits indemnity to your own actions."
        },
        {
            pattern: 'unlimited liability',
            explanation: "There's no cap on how much you could owe. This is scary! Usually liability should be limited to what you were paid.",
            whatToDo: "🚨 Add: 'Total liability shall not exceed the fees paid under this agreement.' This is industry standard.",
            legalRight: "Unlimited liability is disproportionate for freelancers. Courts may reduce unconscionable penalties."
        }
    ],
    confidentiality: [
        {
            pattern: 'perpetual confidentiality',
            explanation: "You must keep things secret forever. Normal is 1-2 years. Perpetual obligations can be burdensome.",
            whatToDo: "✅ Negotiate: 'Confidentiality obligations shall survive for 2 years after termination, except for trade secrets.'",
            legalRight: "Reasonable confidentiality is 1-3 years. Perpetual obligations should be limited to actual trade secrets, not general information."
        },
        {
            pattern: 'cannot mention client name',
            explanation: "You can't even say you worked with them. This limits your ability to build a portfolio. Try to negotiate this.",
            whatToDo: "✅ Request: 'Contractor may mention client name and general nature of work in portfolio, without revealing confidential details.'",
            legalRight: "While clients can request discretion, completely hiding the working relationship is unusual and negotiable."
        }
    ]
};

export function generateELI5Explanation(clause: ExtractedClause): ELI5Result {
    const lowerText = clause.text.toLowerCase();

    // Check for matching templates
    const templates = ELI5_TEMPLATES[clause.type] || [];

    for (const template of templates) {
        if (lowerText.includes(template.pattern.toLowerCase())) {
            return {
                explanation: template.explanation,
                whatToDo: template.whatToDo,
                legalRight: template.legalRight
            };
        }
    }

    // Check all templates if type-specific didn't match
    for (const [, typeTemplates] of Object.entries(ELI5_TEMPLATES)) {
        for (const template of typeTemplates) {
            if (lowerText.includes(template.pattern.toLowerCase())) {
                return {
                    explanation: template.explanation,
                    whatToDo: template.whatToDo,
                    legalRight: template.legalRight
                };
            }
        }
    }

    // Generate generic response based on matched law
    if (clause.matchedLaw) {
        return {
            explanation: `This clause relates to ${clause.matchedLaw.title}. ${clause.matchedLaw.shortDescription}. You should review this carefully.`,
            whatToDo: "✅ Review this clause carefully. If unsure, consult a lawyer before signing. You can always ask for changes.",
            legalRight: `Under Indian law, this type of clause is regulated by ${clause.matchedLaw.section}. Know your rights and don't be afraid to negotiate.`
        };
    }

    // Fallback generic response
    return generateGenericResponse(clause.type, clause.matchedKeywords);
}

function generateGenericResponse(type: ClauseType, keywords: string[]): ELI5Result {
    const typeResponses: Record<ClauseType, ELI5Result> = {
        non_compete: {
            explanation: "This clause talks about restrictions on your future work.",
            whatToDo: "✅ In India, most non-compete clauses are NOT enforceable. You can push back or sign knowing it's likely void.",
            legalRight: "Section 27 of Indian Contract Act makes restraint of trade void. You have the right to work for anyone."
        },
        ip_transfer: {
            explanation: "This is about who owns the work you create.",
            whatToDo: "✅ Ensure IP transfers only after payment. Retain pre-existing work rights. Ask for portfolio rights.",
            legalRight: "IP transfer is legal with fair compensation. You can negotiate to keep certain rights."
        },
        termination: {
            explanation: "This explains when and how the contract can be ended.",
            whatToDo: "✅ Ensure termination rights are MUTUAL. You should be paid for work done up to termination date.",
            legalRight: "You cannot be forced to work unwillingly. Payment for completed work is your right."
        },
        payment: {
            explanation: "This covers how and when you'll be paid.",
            whatToDo: "✅ Standard is 15-30 days. Negotiate for milestone payments or advance for large projects.",
            legalRight: "You're entitled to timely payment for work performed. Consider late payment interest clauses."
        },
        liability: {
            explanation: "This is about who's responsible if something goes wrong.",
            whatToDo: "✅ Ensure liability is capped at the contract value. Mutual limitations are fair.",
            legalRight: "Unlimited liability is unreasonable. Courts may reduce disproportionate penalties."
        },
        confidentiality: {
            explanation: "This covers what information you must keep secret.",
            whatToDo: "✅ 1-2 year duration is reasonable. Ensure you can mention the work in your portfolio.",
            legalRight: "Reasonable confidentiality is enforceable, but perpetual obligations may be challenged."
        },
        jurisdiction: {
            explanation: "This determines which laws apply and where disputes are resolved.",
            whatToDo: "✅ Always push for Indian jurisdiction. You should be able to access local courts.",
            legalRight: "Section 28 protects your right to legal proceedings. Foreign jurisdiction makes justice inaccessible."
        },
        indemnity: {
            explanation: "This is about protecting the other party from losses.",
            whatToDo: "✅ Limit indemnity to YOUR negligence only. Cap it at the contract value.",
            legalRight: "Indemnifying for others' faults is unfair. Standard is limited to your own actions."
        },
        other: {
            explanation: "Review this clause to understand your obligations.",
            whatToDo: "✅ Read carefully. If you don't understand, ask for clarification or consult a lawyer.",
            legalRight: "You have the right to understand every clause before signing. Never sign what you don't understand."
        }
    };

    let result = typeResponses[type] || typeResponses.other;

    if (keywords.length > 0) {
        result.explanation += ` Key terms found: ${keywords.slice(0, 3).join(', ')}.`;
    }

    return result;
}

export function simplifyLegalPhrase(phrase: string): string {
    const simplifications: Record<string, string> = {
        'indemnify and hold harmless': 'protect them from any losses',
        'notwithstanding the foregoing': 'despite anything said earlier',
        'in perpetuity': 'forever',
        'hereunder': 'under this agreement',
        'heretofore': 'before now',
        'whereas': 'given that',
        'forthwith': 'immediately',
        'mutatis mutandis': 'with necessary changes',
        'inter alia': 'among other things',
        'ab initio': 'from the beginning',
        'force majeure': 'events beyond control (like natural disasters)',
        'ipso facto': 'by that very fact',
        'prima facie': 'at first look',
        'pro rata': 'proportionally',
        'bona fide': 'genuine/in good faith',
        'de facto': 'in practice',
        'quid pro quo': 'something for something',
        'sine qua non': 'essential requirement',
        'modus operandi': 'way of working',
        'caveat emptor': 'buyer beware',
        'res ipsa loquitur': 'the facts speak for themselves'
    };

    let simplified = phrase.toLowerCase();
    for (const [legal, simple] of Object.entries(simplifications)) {
        simplified = simplified.replace(new RegExp(legal, 'gi'), simple);
    }

    return simplified;
}
