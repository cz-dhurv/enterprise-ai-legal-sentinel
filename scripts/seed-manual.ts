
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const CONSTITUTION_ARTICLES = [
    {
        section: "Article 14",
        title: "Equality before law",
        description: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India. Relevance: Protects against arbitrary discrimination in contracts or government tenders.",
        keywords: "equality, discrimination, arbitrary, fairness"
    },
    {
        section: "Article 19(1)(g)",
        title: "Right to practice any profession",
        description: "All citizens shall have the right to practice any profession, or to carry on any occupation, trade or business. Relevance: Protects freelancers against unreasonable non-compete clauses or restraints of trade.",
        keywords: "profession, trade, business, non-compete, right to work, occupation"
    },
    {
        section: "Article 21",
        title: "Protection of life and personal liberty",
        description: "No person shall be deprived of his life or personal liberty except according to procedure established by law. Relevance: Courts have interpreted 'right to life' to include the 'right to livelihood'. Unfair termination depriving one of livelihood may be challenged.",
        keywords: "livelihood, liberty, survival, unfair termination"
    },
    {
        section: "Article 23",
        title: "Prohibition of traffic in human beings and forced labour",
        description: "Traffic in human beings and begar and other similar forms of forced labour are prohibited. Relevance: Bonded labor is illegal. Contracts cannot force you to work against your will (e.g., cannot force specific performance of personal service).",
        keywords: "forced labor, slavery, bonded labor, exit, resign"
    },
    {
        section: "Article 39(d)",
        title: "Equal pay for equal work",
        description: "The State shall direct its policy towards securing that there is equal pay for equal work for both men and women. Relevance: Principle of fairness in compensation.",
        keywords: "equal pay, fair wages, compensation"
    }
];

async function seed() {
    try {
        console.log('Clearing existing LawArticles (optional)...');
        // await prisma.lawArticle.deleteMany({}); // Safer to keep existing

        console.log(`Seeding ${CONSTITUTION_ARTICLES.length} Manual Articles...`);

        for (const article of CONSTITUTION_ARTICLES) {
            await prisma.lawArticle.create({
                data: {
                    title: article.title,
                    section: article.section,
                    description: article.description,
                    keywords: article.keywords
                }
            });
            console.log(`Created ${article.section}`);
        }
        console.log('Seeding completed successfully.');

    } catch (error) {
        console.error('Error seeding constitution:', error);
    } finally {
        await prisma.$disconnect();
    }
}

seed();
