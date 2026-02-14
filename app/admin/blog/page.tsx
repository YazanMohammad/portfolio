import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { Edit, Plus, FileText, Eye, EyeOff, ExternalLink, Star } from "lucide-react";
import { BlogPost } from "@prisma/client";

export const revalidate = 0;

export default async function AdminBlogPage() {
    const posts = await prisma.blogPost.findMany({
        orderBy: { publishedAt: "desc" },
    });

    return (
        <div className="space-y-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
                <Link href="/admin" className="text-slate-400 hover:text-cyan-400 transition-colors">Admin</Link>
                <span className="text-slate-600">/</span>
                <span className="text-slate-200">Blog</span>
            </div>

            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900/80 to-slate-800/50 border border-cyan-500/10 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                        <FileText className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                            Blog Posts
                        </h1>
                        <p className="text-slate-400 mt-1">Manage your articles and blog content</p>
                    </div>
                </div>
                <Button asChild className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all">
                    <Link href="/admin/blog/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Add New
                    </Link>
                </Button>
            </div>

            {/* Blog Posts Table */}
            <div className="rounded-xl border border-cyan-500/10 bg-slate-900/60 overflow-hidden backdrop-blur-sm">
                <Table>
                    <TableHeader>
                        <TableRow className="border-cyan-500/10 hover:bg-transparent">
                            <TableHead className="text-slate-300 font-semibold">Title</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Category</TableHead>
                            <TableHead className="w-[100px] text-slate-300 font-semibold">Views</TableHead>
                            <TableHead className="w-[100px] text-slate-300 font-semibold">Status</TableHead>
                            <TableHead className="w-[100px] text-slate-300 font-semibold">Featured</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Published</TableHead>
                            <TableHead className="text-right text-slate-300 font-semibold">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {posts.length === 0 && (
                            <TableRow className="border-cyan-500/10">
                                <TableCell colSpan={7} className="text-center h-24 text-slate-500">
                                    No blog posts found. Click "Add New" to create your first post.
                                </TableCell>
                            </TableRow>
                        )}
                        {posts.map((post: BlogPost) => (
                            <TableRow key={post.id} className="border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                                <TableCell className="font-medium text-slate-200 max-w-[300px]">
                                    <div className="flex items-center gap-2">
                                        {post.title}
                                        {post.externalUrl && (
                                            <ExternalLink className="w-3 h-3 text-slate-500" />
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <span className="px-2 py-1 rounded-md bg-slate-800 text-slate-300 text-xs">{post.category}</span>
                                </TableCell>
                                <TableCell className="text-slate-400">{post.views}</TableCell>
                                <TableCell>
                                    {post.published ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-green-500/10 text-green-400 text-xs">
                                            <Eye className="w-3 h-3" /> Published
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-700/50 text-slate-400 text-xs">
                                            <EyeOff className="w-3 h-3" /> Draft
                                        </span>
                                    )}
                                </TableCell>
                                <TableCell>
                                    {post.featured ? (
                                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                                    ) : (
                                        <span className="text-slate-500 text-xs">-</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-slate-400 text-sm">
                                    {new Date(post.publishedAt).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="ghost" size="icon" asChild className="text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10">
                                            <Link href={`/admin/blog/${post.id}`}>
                                                <Edit className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
