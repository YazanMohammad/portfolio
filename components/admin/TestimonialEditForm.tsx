"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Save, ArrowLeft, Star, Trash } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export function TestimonialEditForm({ initialData }: { initialData: any }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(initialData);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/admin/testimonials", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                toast.success("Testimonial updated successfully!");
                router.push("/admin/testimonials");
                router.refresh();
            } else {
                toast.error("Failed to update testimonial");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this testimonial?")) return;

        try {
            const response = await fetch(`/api/admin/testimonials?id=${initialData.id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                toast.success("Testimonial deleted successfully!");
                router.push("/admin/testimonials");
                router.refresh();
            } else {
                toast.error("Failed to delete testimonial");
            }
        } catch (error) {
            toast.error("An error occurred");
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" asChild className="text-slate-400 hover:text-cyan-400">
                        <Link href="/admin/testimonials">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                            Edit Testimonial
                        </h1>
                        <p className="text-slate-400 mt-1">Update testimonial details</p>
                    </div>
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

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-3xl">
                <div className="rounded-xl border border-cyan-500/10 bg-slate-900/60 backdrop-blur-sm p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-slate-300">Name *</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="position" className="text-slate-300">Position *</Label>
                            <Input
                                id="position"
                                value={formData.position}
                                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                required
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="company" className="text-slate-300">Company *</Label>
                            <Input
                                id="company"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                required
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="rating" className="text-slate-300">Rating (1-5) *</Label>
                            <div className="flex items-center gap-2">
                                <Input
                                    id="rating"
                                    type="number"
                                    min="1"
                                    max="5"
                                    value={formData.rating}
                                    onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                                    required
                                    className="bg-slate-800 border-cyan-500/20 text-slate-200"
                                />
                                <div className="flex gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < formData.rating
                                                    ? "text-amber-400 fill-amber-400"
                                                    : "text-slate-600"
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="content" className="text-slate-300">Testimonial Content *</Label>
                        <Textarea
                            id="content"
                            value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            required
                            rows={4}
                            className="bg-slate-800 border-cyan-500/20 text-slate-200"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="imageUrl" className="text-slate-300">Image URL</Label>
                            <Input
                                id="imageUrl"
                                type="url"
                                value={formData.imageUrl || ""}
                                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                placeholder="https://..."
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="linkedinUrl" className="text-slate-300">LinkedIn URL</Label>
                            <Input
                                id="linkedinUrl"
                                type="url"
                                value={formData.linkedinUrl || ""}
                                onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                                placeholder="https://linkedin.com/in/..."
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                            <Label htmlFor="featured" className="text-slate-300">Featured</Label>
                            <Switch
                                id="featured"
                                checked={formData.featured}
                                onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                            />
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                            <Label htmlFor="isVisible" className="text-slate-300">Visible</Label>
                            <Switch
                                id="isVisible"
                                checked={formData.isVisible}
                                onCheckedChange={(checked) => setFormData({ ...formData, isVisible: checked })}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="order" className="text-slate-300">Display Order</Label>
                            <Input
                                id="order"
                                type="number"
                                value={formData.order}
                                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                className="bg-slate-800 border-cyan-500/20 text-slate-200"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500"
                        >
                            <Save className="mr-2 h-4 w-4" />
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            asChild
                            className="border-slate-700 text-slate-300 hover:bg-slate-800"
                        >
                            <Link href="/admin/testimonials">Cancel</Link>
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
