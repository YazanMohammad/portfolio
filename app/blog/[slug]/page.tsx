import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react";
import { Metadata } from "next";

interface BlogPostPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata(props: BlogPostPageProps): Promise<Metadata> {
    const params = await props.params;
    const post = await prisma.blogPost.findUnique({
        where: { slug: params.slug, published: true },
    });

    if (!post) {
        return {
            title: "Post Not Found",
        };
    }

    return {
        title: `${post.title} | Yazan Mohammad`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: post.coverImage ? [post.coverImage] : [],
        },
    };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
    const params = await props.params;

    // Fetch the blog post and increment view count
    const post = await prisma.blogPost.findUnique({
        where: { slug: params.slug, published: true },
    });

    if (!post) {
        notFound();
    }

    // Increment view count
    await prisma.blogPost.update({
        where: { id: post.id },
        data: { views: { increment: 1 } },
    });

    // Parse tags (assuming comma-separated)
    const tags = post.tags ? post.tags.split(",").map((tag) => tag.trim()) : [];

    return (
        <div className="min-h-screen py-20">
            <div className="container-width max-w-4xl">
                {/* Back Button */}
                <Link
                    href="/#blog"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Blog
                </Link>

                {/* Cover Image */}
                {post.coverImage && (
                    <div className="relative w-full h-[400px] rounded-2xl overflow-hidden mb-8">
                        <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    </div>
                )}

                {/* Category Badge */}
                <div className="inline-block px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                    {post.category}
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                    {post.title}
                </h1>

                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8 pb-8 border-b border-white/10">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>
                            {new Date(post.publishedAt).toLocaleDateString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                            })}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime} min read</span>
                    </div>
                    <div className="text-sm">
                        By <span className="text-primary">{post.author}</span>
                    </div>
                    <div className="text-sm">
                        {post.views.toLocaleString()} views
                    </div>
                </div>

                {/* Excerpt */}
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                    {post.excerpt}
                </p>

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none mb-12">
                    <div
                        className="text-foreground leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </div>

                {/* Tags */}
                {tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3 pt-8 border-t border-white/10">
                        <Tag className="w-4 h-4 text-muted-foreground" />
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 bg-secondary/10 text-secondary text-sm rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Footer */}
                <div className="mt-16 pt-8 border-t border-white/10">
                    <Link
                        href="/#blog"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-lg transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to All Posts
                    </Link>
                </div>
            </div>
        </div>
    );
}
