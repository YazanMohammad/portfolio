import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        const { id } = await params;

        await prisma.skill.delete({
            where: { id },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to delete skill" },
            { status: 500 }
        );
    }
}

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session?.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }
        const { id } = await params;
        const body = await req.json();

        const skill = await prisma.skill.update({
            where: { id },
            data: {
                ...(body.name !== undefined && { name: body.name }),
                ...(body.order !== undefined && { order: body.order }),
                ...(body.showInHero !== undefined && { showInHero: body.showInHero }),
            },
        });

        return NextResponse.json(skill);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to update skill" },
            { status: 500 }
        );
    }
}
