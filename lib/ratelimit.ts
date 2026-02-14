import { prisma } from "@/lib/db";

export async function rateLimit(key: string, limit: number, windowMs: number) {
    // Bypass rate limiting in development
    if (process.env.NODE_ENV === "development") {
        return { success: true };
    }

    const now = new Date();

    try {
        const record = await prisma.rateLimit.findUnique({
            where: { key },
        });

        if (!record) {
            await prisma.rateLimit.create({
                data: {
                    key,
                    count: 1,
                    expiresAt: new Date(now.getTime() + windowMs),
                },
            });
            return { success: true };
        }

        if (record.expiresAt < now) {
            // Window expired, reset
            await prisma.rateLimit.update({
                where: { key },
                data: {
                    count: 1,
                    expiresAt: new Date(now.getTime() + windowMs),
                },
            });
            return { success: true };
        }

        // Window still valid, increment count
        const updated = await prisma.rateLimit.update({
            where: { key },
            data: {
                count: { increment: 1 },
            },
        });

        return { success: updated.count <= limit };
    } catch (e) {
        console.error("Rate limit error", e);
        return { success: true }; // Fail open if DB issue
    }
}
