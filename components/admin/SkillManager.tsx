"use client";

import { useState } from "react";
import { Loader2, Plus, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Skill {
    id: string;
    name: string;
    category?: string;
    order: number;
}

export function SkillManager({ initialSkills }: { initialSkills: Skill[] }) {
    const [skills, setSkills] = useState<Skill[]>(initialSkills);
    const [newSkillName, setNewSkillName] = useState("");
    const [adding, setAdding] = useState(false);
    const [deleting, setDeleting] = useState<string | null>(null);

    const addSkill = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newSkillName.trim()) return;

        setAdding(true);
        try {
            const res = await fetch("/api/skills", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: newSkillName,
                    order: skills.length // Simple append to end
                }),
            });

            if (!res.ok) throw new Error("Failed to add skill");

            const newSkill = await res.json();
            setSkills((prev) => [...prev, newSkill]);
            setNewSkillName("");
        } catch (error) {
            console.error(error);
            toast.error("Failed to add skill");
        } finally {
            setAdding(false);
        }
    };

    const deleteSkill = async (id: string) => {
        if (!confirm("Are you sure you want to delete this skill?")) return;

        setDeleting(id);
        try {
            const res = await fetch(`/api/skills/${id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Failed to delete");

            setSkills((prev) => prev.filter((s) => s.id !== id));
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete skill");
        } finally {
            setDeleting(null);
        }
    };

    return (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle>Skills Management</CardTitle>
                <CardDescription>Add or remove skills displayed on your main page.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={addSkill} className="flex gap-4 mb-6">
                    <Input
                        value={newSkillName}
                        onChange={(e) => setNewSkillName(e.target.value)}
                        placeholder="Add a new skill (e.g. Next.js)..."
                        className="max-w-xs"
                        disabled={adding}
                    />
                    <Button type="submit" disabled={adding || !newSkillName.trim()}>
                        {adding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                        Add Skill
                    </Button>
                </form>

                <div className="flex flex-wrap gap-3">
                    {skills.length === 0 && (
                        <p className="text-muted-foreground w-full py-8 text-center bg-muted/20 rounded-lg">
                            No skills added yet. Start adding some!
                        </p>
                    )}
                    {skills.map((skill) => (
                        <Badge
                            key={skill.id}
                            variant="secondary"
                            className="pl-3 pr-2 py-1.5 text-base gap-2 hover:bg-muted"
                        >
                            {skill.name}
                            <button
                                onClick={() => deleteSkill(skill.id)}
                                disabled={deleting === skill.id}
                                className="hover:bg-destructive/10 hover:text-destructive rounded-full p-0.5 transition-colors"
                            >
                                {deleting === skill.id ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                    <X className="w-3 h-3" />
                                )}
                            </button>
                        </Badge>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
