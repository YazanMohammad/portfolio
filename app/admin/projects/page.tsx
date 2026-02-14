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
import { Edit, Trash, Plus, FolderKanban, Star, ExternalLink } from "lucide-react";
import { CustomProject } from "@prisma/client";

export const revalidate = 0;

export default async function AdminProjectsPage() {
    const projects = await prisma.customProject.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="space-y-8">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900/80 to-slate-800/50 border border-cyan-500/10 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                        <FolderKanban className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                            Projects
                        </h1>
                        <p className="text-slate-400 mt-1">Manage your custom portfolio projects</p>
                    </div>
                </div>
                <Button asChild className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all">
                    <Link href="/admin/projects/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Add New
                    </Link>
                </Button>
            </div>

            {/* Projects Table */}
            <div className="rounded-xl border border-cyan-500/10 bg-slate-900/60 overflow-hidden backdrop-blur-sm">
                <Table>
                    <TableHeader>
                        <TableRow className="border-cyan-500/10 hover:bg-transparent">
                            <TableHead className="text-slate-300 font-semibold">Title</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Category</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Technologies</TableHead>
                            <TableHead className="w-[100px] text-slate-300 font-semibold">Featured</TableHead>
                            <TableHead className="text-right text-slate-300 font-semibold">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {projects.length === 0 && (
                            <TableRow className="border-cyan-500/10">
                                <TableCell colSpan={5} className="text-center h-24 text-slate-500">
                                    No projects found. Click "Add New" to create your first project.
                                </TableCell>
                            </TableRow>
                        )}
                        {projects.map((project: CustomProject) => (
                            <TableRow key={project.id} className="border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                                <TableCell className="font-medium text-slate-200">{project.title}</TableCell>
                                <TableCell>
                                    <span className="px-2 py-1 rounded-md bg-slate-800 text-slate-300 text-xs">{project.category}</span>
                                </TableCell>
                                <TableCell className="max-w-[200px] truncate text-slate-400">{project.technologies}</TableCell>
                                <TableCell>
                                    {project.featured ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs">
                                            <Star className="w-3 h-3" /> Featured
                                        </span>
                                    ) : (
                                        <span className="text-slate-500 text-xs">No</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="ghost" size="icon" asChild className="text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10">
                                            <Link href={`/admin/projects/${project.id}`}>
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

