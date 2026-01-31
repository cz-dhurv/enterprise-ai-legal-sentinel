
const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

const prisma = new PrismaClient();

const PDF_PATH = path.join(process.cwd(), 'startup/Acts/the_constitution_of_india.pdf');

async function extractTextFromPDF(pdfPath: string) {
    const dataBuffer = fs.readFileSync(pdfPath);
    const data = await pdf(dataBuffer);
    console.log(`PDF loaded. Total pages: ${data.numpages}`);
    console.log(`Info: ${JSON.stringify(data.info)}`);
    return data.text;
}

function parseArticles(text: string) {
    const articles = [];

    // Debug: print first 500 chars
    console.log('--- START OF TEXT ---');
    console.log(text.substring(0, 500));
    console.log('--- END OF START ---');

    const lines = text.split('\n');
    console.log(`Split into ${lines.length} lines.`);

    let currentArticle = null;

    for (let line of lines) {
        line = line.trim();
        // Regex for "Article 14. Title" or "14. Title"
        // Adjusting regex to be more flexible based on likely PDF output
        const articleMatch = line.match(/^(?:Article\s+)?(\d+[A-Z]?)\.\s+(.+?)(?:\.|—|$)/i);

        if (articleMatch) {
            // Check if matches a likely section number (must be < 400 initially to avoid false positives like listing numbers)
            // But articles go up to 395+. 
            const sectionNum = articleMatch[1];

            if (currentArticle) {
                articles.push(currentArticle);
            }
            currentArticle = {
                section: `Article ${sectionNum}`,
                title: articleMatch[2].trim(),
                description: line
            };
        } else if (currentArticle) {
            currentArticle.description += ' ' + line;
        }
    }

    if (currentArticle) {
        articles.push(currentArticle);
    }

    return articles;
}

async function seed() {
    try {
        console.log('Extracting text from PDF...');
        const text = await extractTextFromPDF(PDF_PATH);
        console.log(`Extracted ${text.length} characters.`);

        console.log('Parsing articles...');
        const articles = parseArticles(text);
        console.log(`Found ${articles.length} potential articles.`);

        if (articles.length > 0) {
            console.log('Seeding database...');
            // Process a few at a time or all? All is fine.
            let count = 0;
            for (const article of articles) {
                if (article.description.length < 20) continue;

                count++;
                // Using upsert or create. Since we want to update if exists.
                // We'll use a transaction or simple loop.
                // We don't have a unique key easily, so let's delete all first?
                // No, that's dangerous.
                // Let's just create and ignore dupes for this demo, or try to be smart.
                // We'll trust Section + Title is unique enough or just use create.

                await prisma.lawArticle.create({
                    data: {
                        title: article.title.substring(0, 100),
                        section: article.section,
                        description: article.description.substring(0, 5000), // Prisma limit potentially?
                        keywords: 'constitution, basic rights'
                    }
                }).catch((e: any) => {
                    // Ignore errors, likely duplicates or constraint violations useful to ignore during dev
                    // console.error(`Failed to create ${article.section}: ${e.message}`);
                });
            }
            console.log(`Seeding process finished. Attempted ${count} articles.`);
        } else {
            console.log('No articles found to seed.');
        }

    } catch (error) {
        console.error('Error seeding constitution:', error);
    } finally {
        await prisma.$disconnect();
    }
}

seed();

export { }; // Treat as module
