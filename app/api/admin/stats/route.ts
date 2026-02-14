import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
    try {
        const { yearsExperience, projectsCompleted, technologiesMastered, githubContributions } = await req.json();

        // Upsert stats
        const stats = await prisma.siteStats.upsert({
            where: { id: "default" },
            update: {
                yearsExperience,
                projectsCompleted,
                technologiesMastered,
                githubContributions,
            },
            create: {
                id: "default",
                yearsExperience,
                projectsCompleted,
                technologiesMastered,
                githubContributions,
            },
        });

        return NextResponse.json({ success: true, stats });
    } catch (error) {
        console.error("Error updating stats:", error);
        return NextResponse.json(
            { error: "Failed to update stats" },
            { status: 500 }
        );
    }
}
