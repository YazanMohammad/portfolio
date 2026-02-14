import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Starting seed...");

    // 1. Admin User
    const password = await hash("admin123", 10);
    const admin = await prisma.admin.upsert({
        where: { username: "root" },
        update: {},
        create: {
            username: "root",
            email: "ybmoh03@gmail.com",
            password,
        },
    });
    console.log("👤 Admin user created/verified");

    // 2. Experience
    await prisma.experience.create({
        data: {
            company: "Xocialive",
            position: "Software Engineering Intern",
            startDate: new Date("2024-09-01"),
            endDate: new Date("2025-01-31"),
            description: "• Developed and maintained web applications using React.JS, ASP.NET Core, and MS SQL Server.\n• Assisted in backend development, optimizing database queries for improved performance.\n• Collaborated with a team to enhance UI/UX for a seamless user experience.",
            current: false,
        },
    });
    console.log("💼 Experience seeded");

    // 3. Projects
    await prisma.customProject.createMany({
        data: [
            {
                title: "Tic-Tac-Toe",
                description: "Developed an interactive Tic-Tac-Toe game with state management and responsive UI.",
                technologies: "React.JS",
                category: "Web Development",
                featured: true,
                isVisible: true,
                order: 1,
            },
            {
                title: "Chat App",
                description: "Built a chat application with React (frontend) and ASP.NET Core (backend). Integrated SignalR for real-time, two-way communication. Optimized state management.",
                technologies: "React.JS, ASP.NET Core, SignalR",
                category: "Full Stack",
                featured: true,
                isVisible: true,
                order: 2,
            },
        ],
    });
    console.log("🚀 Projects seeded");

    // 4. Education
    await prisma.education.create({
        data: {
            school: "Zarqa University",
            degree: "B.S. (Computer Science)",
            startDate: new Date("2021-01-01"), // Approximate start based on year
            endDate: new Date("2024-01-01"),   // Approximate end
            description: "GPA: 76.1%",
        },
    });
    console.log("🎓 Education seeded");

    // 5. Skills
    const skills = [
        // Languages
        { name: "C", category: "Languages" },
        { name: "Java", category: "Languages" },
        { name: "JavaScript", category: "Languages" },
        { name: "SQL", category: "Languages" },
        { name: "Python", category: "Languages" },
        { name: "C++", category: "Languages" },
        { name: "PHP", category: "Languages" },
        // Frameworks
        { name: "React.js", category: "Frameworks" },
        { name: "ASP.NET Core", category: "Frameworks" },
        // Other
        { name: "Git", category: "Tools" },
        { name: "EF Core", category: "Tools" },
        { name: "TypeScript", category: "Languages" },
        { name: "LLMs", category: "Technologies" },
    ];

    for (const skill of skills) {
        await prisma.skill.create({
            data: skill,
        });
    }
    console.log("🛠️ Skills seeded");

    console.log("✅ Seeding completed!");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
