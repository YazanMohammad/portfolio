import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();

        const testimonial = await prisma.testimonial.create({
            data: {
                name: data.name,
                position: data.position,
                company: data.company,
                content: data.content,
                rating: data.rating,
                imageUrl: data.imageUrl || null,
                linkedinUrl: data.linkedinUrl || null,
                featured: data.featured || false,
                isVisible: data.isVisible !== undefined ? data.isVisible : true,
                order: data.order || 0,
            },
        });

        return NextResponse.json({ success: true, testimonial });
    } catch (error) {
        console.error("Error creating testimonial:", error);
        return NextResponse.json(
            { error: "Failed to create testimonial" },
            { status: 500 }
        );
    }
}

export async function PUT(req: NextRequest) {
    try {
        const data = await req.json();
        const { id, ...updateData } = data;

        const testimonial = await prisma.testimonial.update({
            where: { id },
            data: updateData,
        });

        return NextResponse.json({ success: true, testimonial });
    } catch (error) {
        console.error("Error updating testimonial:", error);
        return NextResponse.json(
            { error: "Failed to update testimonial" },
            { status: 500 }
        );
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json(
                { error: "ID is required" },
                { status: 400 }
            );
        }

        await prisma.testimonial.delete({
            where: { id },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Error deleting testimonial:", error);
        return NextResponse.json(
            { error: "Failed to delete testimonial" },
            { status: 500 }
        );
    }
}
