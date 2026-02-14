import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seedNewFeatures() {
    console.log("Seeding new features...");

    // Seed Site Stats
    await prisma.siteStats.upsert({
        where: { id: "default" },
        update: {
            yearsExperience: 3,
            projectsCompleted: 50,
            technologiesMastered: 20,
            githubContributions: 1000,
        },
        create: {
            id: "default",
            yearsExperience: 3,
            projectsCompleted: 50,
            technologiesMastered: 20,
            githubContributions: 1000,
        },
    });

    // Seed Availability Status
    await prisma.availabilityStatus.upsert({
        where: { id: "default" },
        update: {
            isAvailable: true,
            status: "Open to opportunities",
            message: "Looking for exciting full-stack development opportunities!",
        },
        create: {
            id: "default",
            isAvailable: true,
            status: "Open to opportunities",
            message: "Looking for exciting full-stack development opportunities!",
        },
    });

    // Seed Sample Testimonials
    const testimonials = [
        {
            name: "John Doe",
            position: "Senior Tech Lead",
            company: "Tech Corp",
            content: "Yazan is an exceptional developer with a deep understanding of modern web technologies. His ability to deliver high-quality code under tight deadlines is impressive.",
            rating: 5,
            featured: true,
            order: 1,
        },
        {
            name: "Jane Smith",
            position: "Product Manager",
            company: "StartupXYZ",
            content: "Working with Yazan was a fantastic experience. He not only delivered technically sound solutions but also provided valuable insights that improved our product.",
            rating: 5,
            featured: true,
            order: 2,
        },
        {
            name: "Mike Johnson",
            position: "CTO",
            company: "InnovateLab",
            content: "Yazan's full-stack expertise and problem-solving skills make him a valuable asset to any team. Highly recommended!",
            rating: 5,
            featured: false,
            order: 3,
        },
    ];

    for (const testimonial of testimonials) {
        await prisma.testimonial.upsert({
            where: { id: testimonial.name.toLowerCase().replace(" ", "-") },
            update: testimonial,
            create: {
                id: testimonial.name.toLowerCase().replace(" ", "-"),
                ...testimonial,
            },
        });
    }

    // Seed Sample Blog Posts
    const blogPosts = [
        {
            title: "Building Scalable APIs with Next.js and Prisma",
            slug: "scalable-apis-nextjs-prisma",
            excerpt: "Learn how to build performant and scalable REST APIs using Next.js App Router and Prisma ORM.",
            content: "Full content here...",
            category: "Tutorial",
            tags: JSON.stringify(["Next.js", "Prisma", "API"]),
            readTime: 8,
            published: true,
            featured: true,
        },
        {
            title: "Modern State Management in React",
            slug: "modern-state-management-react",
            excerpt: "Exploring different approaches to state management in React applications, from Context API to Zustand.",
            content: "Full content here...",
            category: "Guide",
            tags: JSON.stringify(["React", "State Management", "JavaScript"]),
            readTime: 10,
            published: true,
            featured: true,
        },
    ];

    for (const post of blogPosts) {
        await prisma.blogPost.upsert({
            where: { slug: post.slug },
            update: post,
            create: post,
        });
    }

    console.log("✅ New features seeded successfully!");
}

seedNewFeatures()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
