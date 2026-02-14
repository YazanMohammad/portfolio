
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { z } from "zod";

const educationSchema = z.object({
    degree: z.string().min(1),
    school: z.string().min(1),
    startDate: z.string().transform((str) => new Date(str)),
    endDate: z.string().optional().nullable().transform((str) => str ? new Date(str) : null),
    description: z.string().min(1),
    logoUrl: z.string().optional(),
});

export async function GET() {
    const education = await prisma.education.findMany({
        orderBy: { startDate: "desc" },
    });
    return NextResponse.json(education);
}

export async function POST(req: Request) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const validatedData = educationSchema.parse(body);

        const education = await prisma.education.create({
            data: validatedData,
        });

        return NextResponse.json(education, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 });
        }
        return NextResponse.json(
            { error: "Failed to create education" },
            { status: 500 }
        );
    }
}
