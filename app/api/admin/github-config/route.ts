import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";
import { auth } from "@/auth";

const configSchema = z.object({
    repoId: z.number(),
    isVisible: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
});

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const configs = await prisma.githubRepoConfig.findMany();
        return NextResponse.json(configs);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch configs" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const validatedData = configSchema.parse(body);

        const config = await prisma.githubRepoConfig.upsert({
            where: { repoId: validatedData.repoId },
            update: {
                ...(validatedData.isVisible !== undefined && { isVisible: validatedData.isVisible }),
                ...(validatedData.isFeatured !== undefined && { isFeatured: validatedData.isFeatured }),
            },
            create: {
                repoId: validatedData.repoId,
                isVisible: validatedData.isVisible ?? true,
                isFeatured: validatedData.isFeatured ?? false,
            },
        });

        return NextResponse.json(config);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 });
        }
        return NextResponse.json(
            { error: "Failed to update config" },
            { status: 500 }
        );
    }
}
