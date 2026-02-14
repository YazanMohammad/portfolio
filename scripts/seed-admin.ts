import { prisma } from "../lib/db";
import { hash } from "bcryptjs";

async function main() {
    const username = "admin";
    const email = "ybmoh03@gmail.com";
    const password = "password123";
    const hashedPassword = await hash(password, 10);

    console.log("Seeding admin...");
    try {
        const user = await prisma.admin.upsert({
            where: { username },
            update: {},
            create: {
                username,
                email,
                password: hashedPassword,
            },
        });
        console.log("Admin seeded:", user);
    } catch (e) {
        console.error("Error seeding admin:", e);
    }
}

main();
