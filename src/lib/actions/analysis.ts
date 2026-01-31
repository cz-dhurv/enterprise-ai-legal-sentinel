'use server'
import { prisma } from "@/lib/db"
import { auth } from "@/auth"
import type { AnalysisResult } from "@/lib/types"

export async function saveAnalysis(result: AnalysisResult, content: string) {
    const session = await auth();

    // If not logged in, we can't save to a user. 
    // You might want to allow anonymous, but schema requires userId.
    // If not logged in, we can't save to a user. 
    if (!session?.user?.email) {
        return { error: "Not authenticated" };
    }

    try {
        const analysis = await prisma.analysis.create({
            data: {
                // Connect via email which is unique
                user: { connect: { email: session.user.email } },

                content: content.substring(0, 50000), // Limit size just in case
                overallScore: result.overallScore,
                riskLevel: result.riskLevel,
                summary: result.summary,
                documentName: result.documentName,
                clauses: {
                    create: result.clauses.map(c => ({
                        type: c.type,
                        originalText: c.originalText,
                        explanation: c.explanation,
                        whatToDo: c.whatToDo,
                        riskLevel: c.riskLevel
                    }))
                }
            }
        });
        return { success: true, id: analysis.id };
    } catch (error) {
        console.error("Failed to save analysis:", error);
        return { error: "Failed to save" };
    }
}
