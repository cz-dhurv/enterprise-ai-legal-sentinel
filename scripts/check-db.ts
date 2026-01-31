
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function check() {
    const count = await prisma.lawArticle.count();
    console.log(`Total LawArticles: ${count}`);
    const first = await prisma.lawArticle.findFirst();
    console.log('First Article:', first);
}

check().catch(console.error).finally(() => prisma.$disconnect());
