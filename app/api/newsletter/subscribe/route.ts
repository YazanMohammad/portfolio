import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
    try {
        const { email, name } = await req.json();

        if (!email || !email.includes("@")) {
            return NextResponse.json(
                { error: "Valid email is required" },
                { status: 400 }
            );
        }

        // Check if already subscribed
        const existing = await prisma.newsletterSubscriber.findUnique({
            where: { email }
        });

        if (existing) {
            if (existing.isActive) {
                return NextResponse.json(
                    { error: "You're already subscribed!" },
                    { status: 400 }
                );
            } else {
                // Reactivate
                await prisma.newsletterSubscriber.update({
                    where: { email },
                    data: { isActive: true, name, confirmedAt: new Date() }
                });
                return NextResponse.json({ success: true });
            }
        }

        // Create new subscriber
        await prisma.newsletterSubscriber.create({
            data: {
                email,
                name: name || undefined,
                confirmedAt: new Date(),
                source: "website"
            }
        });

        // TODO: Send welcome email using Resend or nodemailer

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Newsletter subscription error:", error);
        return NextResponse.json(
            { error: "Failed to subscribe" },
            { status: 500 }
        );
    }
}
