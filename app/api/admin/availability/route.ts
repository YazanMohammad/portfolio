import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
    try {
        const { isAvailable, status, message } = await req.json();

        // Upsert availability
        const availability = await prisma.availabilityStatus.upsert({
            where: { id: "default" },
            update: {
                isAvailable,
                status,
                message: message || null,
            },
            create: {
                id: "default",
                isAvailable,
                status,
                message: message || null,
            },
        });

        return NextResponse.json({ success: true, availability });
    } catch (error) {
        console.error("Error updating availability:", error);
        return NextResponse.json(
            { error: "Failed to update availability" },
            { status: 500 }
        );
    }
}
