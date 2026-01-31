
'use server'

import { prisma } from "@/lib/db";

export interface ConstitutionArticle {
    section: string;
    title: string;
    description: string;
}

export async function findRelevantConstitutionArticle(text: string): Promise<ConstitutionArticle | null> {
    if (!text) return null;

    const articles = await prisma.lawArticle.findMany();

    let bestMatch: ConstitutionArticle | null = null;
    let maxScore = 0;

    const lowerText = text.toLowerCase();

    for (const article of articles) {
        let score = 0;
        const keywords = article.keywords?.split(',').map(k => k.trim().toLowerCase()) || [];

        for (const word of keywords) {
            if (lowerText.includes(word)) score += 2;
        }

        const titleWords = article.title.toLowerCase().split(' ');
        for (const word of titleWords) {
            if (word.length > 3 && lowerText.includes(word)) score += 1;
        }

        if (score > maxScore && score > 0) {
            maxScore = score;
            bestMatch = {
                section: article.section,
                title: article.title,
                description: article.description
            };
        }
    }

    return bestMatch;
}
