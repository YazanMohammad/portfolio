import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const projectSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    technologies: z.string().min(1, "Technologies are required"),
    category: z.string().min(1, "Category is required"),
    liveUrl: z.string().optional().or(z.literal("")),
    githubUrl: z.string().optional().or(z.literal("")),
    imageUrl: z.string().optional().or(z.literal("")),
    featured: z.boolean().default(false),
});

export async function GET() {
    try {
        const projects = await prisma.customProject.findMany({
            orderBy: { order: "asc" }, // or createdAt desc
        });
        return NextResponse.json(projects);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        // Basic auth check (TODO: Replace with real auth middleware)
        // const authHeader = req.headers.get("authorization");
        // if (authHeader !== `Bearer ${process.env.ADMIN_TOKEN}`) {
        //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        // }

        const body = await req.json();
        const validatedData = projectSchema.parse(body);

        const project = await prisma.customProject.create({
            data: validatedData,
        });

        return NextResponse.json(project, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 });
        }
        return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
    }
}
