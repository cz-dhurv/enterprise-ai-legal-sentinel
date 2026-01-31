import { prisma } from "../src/lib/db"

async function main() {
    console.log("Testing DB connection...");
    try {
        const userCount = await prisma.user.count();
        console.log("Current user count:", userCount);
        console.log("DB Connection SUCCESS");
    } catch (e) {
        console.error("DB Connection FAILED", e);
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect()
    })
