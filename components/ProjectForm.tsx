"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CustomProject } from "@prisma/client"
import { toast } from "sonner"

const formSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    technologies: z.string().min(1, "Technologies are required (comma separated)"),
    category: z.string().min(1, "Category is required"),
    liveUrl: z.string().optional(),
    githubUrl: z.string().optional(),
    imageUrl: z.string().optional(),
    featured: z.boolean().default(false).optional(),
})

type FormValues = z.infer<typeof formSchema>

interface ProjectFormProps {
    initialData?: CustomProject | null
}

export function ProjectForm({ initialData }: ProjectFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: initialData ? {
            title: initialData.title,
            description: initialData.description,
            technologies: initialData.technologies,
            category: initialData.category,
            liveUrl: initialData.liveUrl || "",
            githubUrl: initialData.githubUrl || "",
            imageUrl: initialData.imageUrl || "",
            featured: initialData.featured,
        } : {
            title: "",
            description: "",
            technologies: "",
            category: "web",
            liveUrl: "",
            githubUrl: "",
            imageUrl: "",
            featured: false,
        },
    })

    const onSubmit = async (data: FormValues) => {
        try {
            setLoading(true)
            const url = initialData ? `/api/projects/${initialData.id}` : "/api/projects"
            const method = initialData ? "PUT" : "POST"

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            if (!res.ok) throw new Error("Failed to save project")

            router.refresh()
            router.push("/admin/projects")
        } catch (error) {
            console.error(error)
            toast.error("Something went wrong.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
            <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" {...form.register("title")} placeholder="Project Title" />
                {form.formState.errors.title && (
                    <p className="text-sm text-red-500">{form.formState.errors.title.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" {...form.register("description")} placeholder="Project Description" />
                {form.formState.errors.description && (
                    <p className="text-sm text-red-500">{form.formState.errors.description.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="technologies">Technologies (comma separated)</Label>
                <Input id="technologies" {...form.register("technologies")} placeholder="React, Node.js, Prisma" />
                {form.formState.errors.technologies && (
                    <p className="text-sm text-red-500">{form.formState.errors.technologies.message}</p>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" {...form.register("category")} placeholder="web, backend, etc" />
                </div>

                <div className="flex items-center space-x-2 pt-8">
                    <input
                        type="checkbox"
                        id="featured"
                        {...form.register("featured")}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <Label htmlFor="featured">Featured Project</Label>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="liveUrl">Live URL</Label>
                    <Input id="liveUrl" {...form.register("liveUrl")} placeholder="https://..." />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="githubUrl">GitHub URL</Label>
                    <Input id="githubUrl" {...form.register("githubUrl")} placeholder="https://github.com/..." />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="imageUrl">Preview Image URL (Optional)</Label>
                <Input id="imageUrl" {...form.register("imageUrl")} placeholder="https://example.com/image.png or /images/my-project.png" />
                <p className="text-xs text-muted-foreground">URL to an image hosted online or in your public folder.</p>
            </div>

            <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : initialData ? "Update Project" : "Create Project"}
            </Button>
        </form>
    )
}
