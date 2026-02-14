import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";
import { auth } from "@/auth";

const skillSchema = z.object({
    name: z.string().min(1, "Name is required"),
    category: z.string().default("General"),
    order: z.number().default(0),
});

export async function GET() {
    try {
        const skills = await prisma.skill.findMany({
            orderBy: { order: "asc" },
        });
        return NextResponse.json(skills);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch skills" },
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
        const validatedData = skillSchema.parse(body);

        const skill = await prisma.skill.create({
            data: validatedData,
        });

        return NextResponse.json(skill, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 });
        }
        return NextResponse.json(
            { error: "Failed to create skill" },
            { status: 500 }
        );
    }
}
