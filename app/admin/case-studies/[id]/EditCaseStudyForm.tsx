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
import { CaseStudy } from "@prisma/client";

export default function EditCaseStudyForm({ initialData }: { initialData: CaseStudy }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        id: initialData.id,
        title: initialData.title,
        slug: initialData.slug,
        subtitle: initialData.subtitle || "",
        coverImage: initialData.coverImage || "",
        images: initialData.images || "[]",
        problem: initialData.problem,
        solution: initialData.solution,
        results: initialData.results,
        technologies: initialData.technologies || "[]",
        metrics: initialData.metrics || "{}",
        projectId: initialData.projectId || "",
        testimonialId: initialData.testimonialId || "",
        featured: initialData.featured,
        order: initialData.order,
        isVisible: initialData.isVisible,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/admin/case-studies", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                toast.success("Case study updated successfully!");
                router.push("/admin/case-studies");
                router.refresh();
            } else {
                toast.error("Failed to update case study");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this case study?")) return;

        try {
            const response = await fetch(`/api/admin/case-studies?id=${initialData.id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                toast.success("Case study deleted successfully!");
                router.push("/admin/case-studies");
                router.refresh();
            } else {
                toast.error("Failed to delete case study");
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
                        <Link href="/admin/case-studies">Case Studies</Link>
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
                    Edit Case Study
                </h1>
                <p className="text-slate-400 mt-1">Update case study details</p>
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
                            <Label htmlFor="subtitle">Subtitle</Label>
                            <Input
                                id="subtitle"
                                value={formData.subtitle}
                                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>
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
                            <Label htmlFor="order">Display Order</Label>
                            <Input
                                id="order"
                                type="number"
                                value={formData.order}
                                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="images">Images (JSON array)</Label>
                        <Textarea
                            id="images"
                            value={formData.images}
                            onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                            rows={2}
                            placeholder='["https://example.com/image1.jpg", "https://example.com/image2.jpg"]'
                            className="bg-slate-800 border-cyan-500/20 text-slate-200 font-mono text-sm"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="problem">Problem *</Label>
                        <Textarea
                            id="problem"
                            value={formData.problem}
                            onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                            required
                            rows={4}
                            className="bg-slate-800 border-cyan-500/20 text-slate-200"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="solution">Solution *</Label>
                        <Textarea
                            id="solution"
                            value={formData.solution}
                            onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                            required
                            rows={4}
                            className="bg-slate-800 border-cyan-500/20 text-slate-200"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="results">Results *</Label>
                        <Textarea
                            id="results"
                            value={formData.results}
                            onChange={(e) => setFormData({ ...formData, results: e.target.value })}
                            required
                            rows={4}
                            className="bg-slate-800 border-cyan-500/20 text-slate-200"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="technologies">Technologies (JSON array)</Label>
                            <Textarea
                                id="technologies"
                                value={formData.technologies}
                                onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                                rows={2}
                                placeholder='["React", "Next.js", "TypeScript"]'
                                className="bg-slate-800 border-cyan-500/20 text-slate-200 font-mono text-sm"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="metrics">Metrics (JSON object)</Label>
                            <Textarea
                                id="metrics"
                                value={formData.metrics}
                                onChange={(e) => setFormData({ ...formData, metrics: e.target.value })}
                                rows={2}
                                placeholder='{"Performance": "50% faster", "Users": "10k+"}'
                                className="bg-slate-800 border-cyan-500/20 text-slate-200 font-mono text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="projectId">Project ID (optional)</Label>
                            <Input
                                id="projectId"
                                value={formData.projectId}
                                onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                                placeholder="Link to a CustomProject"
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="testimonialId">Testimonial ID (optional)</Label>
                            <Input
                                id="testimonialId"
                                value={formData.testimonialId}
                                onChange={(e) => setFormData({ ...formData, testimonialId: e.target.value })}
                                placeholder="Link to a Testimonial"
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                            <Label htmlFor="featured">Featured</Label>
                            <Switch
                                id="featured"
                                checked={formData.featured}
                                onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                            <Label htmlFor="isVisible">Visible</Label>
                            <Switch
                                id="isVisible"
                                checked={formData.isVisible}
                                onCheckedChange={(checked) => setFormData({ ...formData, isVisible: checked })}
                            />
                        </div>

                        <div className="flex items-center justify-center p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20 text-slate-400 text-sm">
                            Order: {formData.order}
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" disabled={loading} className="bg-gradient-to-r from-cyan-600 to-blue-600">
                            <Save className="mr-2 h-4 w-4" />
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/admin/case-studies">Cancel</Link>
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
