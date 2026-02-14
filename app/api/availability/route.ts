import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        // Get first availability status record, or create default
        let status = await prisma.availabilityStatus.findFirst();

        if (!status) {
            status = await prisma.availabilityStatus.create({
                data: {
                    isAvailable: true,
                    status: "Open to opportunities",
                    message: "Looking for exciting full-stack opportunities!"
                }
            });
        }

        return NextResponse.json({
            isAvailable: status.isAvailable,
            status: status.status,
            message: status.message
        });
    } catch (error) {
        console.error("Error fetching availability:", error);
        return NextResponse.json(
            { error: "Failed to fetch availability" },
            { status: 500 }
        );
    }
}
