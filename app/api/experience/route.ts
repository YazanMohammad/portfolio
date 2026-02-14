
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const experienceSchema = z.object({
    position: z.string().min(1),
    company: z.string().min(1),
    startDate: z.string().transform((str) => new Date(str)),
    endDate: z.string().optional().nullable().transform((str) => str ? new Date(str) : null),
    description: z.string().min(1),
    logoUrl: z.string().optional(),
    current: z.boolean().default(false),
});

export async function GET() {
    const experience = await prisma.experience.findMany({
        orderBy: { startDate: "desc" },
    });
    return NextResponse.json(experience);
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const validatedData = experienceSchema.parse(body);

        const experience = await prisma.experience.create({
            data: validatedData,
        });

        return NextResponse.json(experience, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 });
        }
        return NextResponse.json(
            { error: "Failed to create experience" },
            { status: 500 }
        );
    }
}
