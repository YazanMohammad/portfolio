"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Save, ArrowLeft, Trash } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { BlogPost } from "@prisma/client";

export default function EditBlogForm({ initialData }: { initialData: BlogPost }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        id: initialData.id,
        title: initialData.title,
        slug: initialData.slug,
        excerpt: initialData.excerpt,
        content: initialData.content,
        category: initialData.category,
        tags: initialData.tags,
        coverImage: initialData.coverImage || "",
        externalUrl: initialData.externalUrl || "",
        readTime: initialData.readTime,
        published: initialData.published,
        featured: initialData.featured,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/admin/blog", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                toast.success("Blog post updated successfully!");
                router.push("/admin/blog");
                router.refresh();
            } else {
                toast.error("Failed to update blog post");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this blog post?")) return;

        try {
            const response = await fetch(`/api/admin/blog?id=${initialData.id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                toast.success("Blog post deleted successfully!");
                router.push("/admin/blog");
                router.refresh();
            } else {
                toast.error("Failed to delete blog post");
            }
        } catch (error) {
            toast.error("An error occurred");
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" asChild>
                        <Link href="/admin"><ArrowLeft className="w-4 h-4 mr-2" />Admin</Link>
                    </Button>
                    <span className="text-slate-600">/</span>
                    <Button variant="ghost" asChild>
                        <Link href="/admin/blog">Blog</Link>
                    </Button>
                    <span className="text-slate-600">/</span>
                    <span className="text-slate-400">Edit</span>
                </div>
                <Button
                    variant="destructive"
                    onClick={handleDelete}
                    className="bg-red-600 hover:bg-red-700"
                >
                    <Trash className="w-4 h-4 mr-2" />
                    Delete
                </Button>
            </div>

            <div>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                    Edit Blog Post
                </h1>
                <p className="text-slate-400 mt-1">Update article details</p>
            </div>

            <form onSubmit={handleSubmit} className="max-w-4xl">
                <div className="rounded-xl border border-cyan-500/10 bg-slate-900/60 backdrop-blur-sm p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => {
                                    const title = e.target.value;
                                    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
                                    setFormData({ ...formData, title, slug });
                                }}
                                required
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="slug">Slug *</Label>
                            <Input
                                id="slug"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                required
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category">Category *</Label>
                            <Input
                                id="category"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                required
                                placeholder="e.g., Tutorial, Guide, News"
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="excerpt">Excerpt *</Label>
                        <Textarea
                            id="excerpt"
                            value={formData.excerpt}
                            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                            required
                            rows={2}
                            className="bg-slate-800 border-cyan-500/20 text-slate-200"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="content">Content *</Label>
                        <Textarea
                            id="content"
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            required
                            rows={10}
                            placeholder="Write your article content here (supports Markdown)"
                            className="bg-slate-800 border-cyan-500/20 text-slate-200 font-mono text-sm"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="coverImage">Cover Image URL</Label>
                            <Input
                                id="coverImage"
                                type="url"
                                value={formData.coverImage}
                                onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="externalUrl">External URL (optional)</Label>
                            <Input
                                id="externalUrl"
                                type="url"
                                value={formData.externalUrl}
                                onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                                placeholder="Link to Dev.to, Medium, etc."
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="tags">Tags (comma-separated)</Label>
                            <Input
                                id="tags"
                                value={formData.tags}
                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                placeholder="React, TypeScript, Next.js"
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="readTime">Read Time (minutes)</Label>
                            <Input
                                id="readTime"
                                type="number"
                                value={formData.readTime}
                                onChange={(e) => setFormData({ ...formData, readTime: parseInt(e.target.value) })}
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                            <Label htmlFor="published">Published</Label>
                            <Switch
                                id="published"
                                checked={formData.published}
                                onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                            <Label htmlFor="featured">Featured</Label>
                            <Switch
                                id="featured"
                                checked={formData.featured}
                                onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" disabled={loading} className="bg-gradient-to-r from-cyan-600 to-blue-600">
                            <Save className="mr-2 h-4 w-4" />
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/admin/blog">Cancel</Link>
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
