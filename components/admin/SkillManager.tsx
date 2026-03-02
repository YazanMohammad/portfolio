"use client";

import { useState, useRef } from "react";
import { Loader2, Plus, X, ChevronUp, ChevronDown, Pencil, Check, Monitor } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Skill {
    id: string;
    name: string;
    category?: string;
    order: number;
    showInHero: boolean;
}

export function SkillManager({ initialSkills }: { initialSkills: Skill[] }) {
    const [skills, setSkills] = useState<Skill[]>(initialSkills);
    const [newSkillName, setNewSkillName] = useState("");
    const [adding, setAdding] = useState(false);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingName, setEditingName] = useState("");
    const [saving, setSaving] = useState<string | null>(null);
    const [toggling, setToggling] = useState<string | null>(null);
    const editInputRef = useRef<HTMLInputElement>(null);

    const heroSkills = skills.filter(s => s.showInHero);
    const displaySkills = heroSkills.length > 0
        ? heroSkills.map(s => `"${s.name}"`).join(", ")
        : '"React", "Next.js", "C#", "Azure"';

    const addSkill = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newSkillName.trim()) return;
        setAdding(true);
        try {
            const res = await fetch("/api/skills", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: newSkillName.trim(), order: skills.length }),
            });
            if (!res.ok) throw new Error();
            const newSkill = await res.json();
            setSkills(prev => [...prev, newSkill]);
            setNewSkillName("");
            toast.success("Skill added");
        } catch {
            toast.error("Failed to add skill");
        } finally {
            setAdding(false);
        }
    };

    const deleteSkill = async (id: string) => {
        if (!confirm("Delete this skill?")) return;
        setDeleting(id);
        try {
            const res = await fetch(`/api/skills/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error();
            setSkills(prev => prev.filter(s => s.id !== id));
            toast.success("Skill removed");
        } catch {
            toast.error("Failed to delete skill");
        } finally {
            setDeleting(null);
        }
    };

    const toggleHero = async (id: string, current: boolean) => {
        setToggling(id);
        const next = !current;
        setSkills(prev => prev.map(s => s.id === id ? { ...s, showInHero: next } : s));
        try {
            const res = await fetch(`/api/skills/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ showInHero: next }),
            });
            if (!res.ok) throw new Error();
        } catch {
            // Revert on failure
            setSkills(prev => prev.map(s => s.id === id ? { ...s, showInHero: current } : s));
            toast.error("Failed to update skill");
        } finally {
            setToggling(null);
        }
    };

    const startEdit = (skill: Skill) => {
        setEditingId(skill.id);
        setEditingName(skill.name);
        setTimeout(() => editInputRef.current?.focus(), 0);
    };

    const saveEdit = async (id: string) => {
        const trimmed = editingName.trim();
        if (!trimmed) return;
        setSaving(id);
        try {
            const res = await fetch(`/api/skills/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: trimmed }),
            });
            if (!res.ok) throw new Error();
            setSkills(prev => prev.map(s => s.id === id ? { ...s, name: trimmed } : s));
            setEditingId(null);
            toast.success("Skill renamed");
        } catch {
            toast.error("Failed to rename skill");
        } finally {
            setSaving(null);
        }
    };

    const moveSkill = async (index: number, direction: "up" | "down") => {
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= skills.length) return;

        const reordered = [...skills];
        [reordered[index], reordered[newIndex]] = [reordered[newIndex], reordered[index]];
        const withOrder = reordered.map((s, i) => ({ ...s, order: i }));
        setSkills(withOrder);

        const a = withOrder[index];
        const b = withOrder[newIndex];
        try {
            await Promise.all([
                fetch(`/api/skills/${a.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ order: a.order }),
                }),
                fetch(`/api/skills/${b.id}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ order: b.order }),
                }),
            ]);
        } catch {
            toast.error("Failed to save order");
        }
    };

    return (
        <div className="space-y-6">
            {/* Hero Preview */}
            <Card className="bg-slate-900/60 border-cyan-500/20">
                <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                        <Monitor className="w-4 h-4 text-cyan-400" />
                        <CardTitle className="text-sm text-cyan-400">Hero Code Box Preview</CardTitle>
                    </div>
                    <CardDescription className="text-slate-500 text-xs">
                        Check the skills you want to appear here. Updates live as you toggle.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-xl bg-slate-950 border border-white/5 overflow-hidden font-mono text-sm">
                        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-white/[0.03] border-b border-white/5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                            <span className="ml-3 text-xs text-slate-500">developer.tsx</span>
                        </div>
                        <div className="p-5 space-y-0.5 text-xs leading-6">
                            <div><span className="text-pink-400">const</span> <span className="text-blue-400">developer</span> <span className="text-white"> = </span><span className="text-yellow-400">{"{"}</span></div>
                            <div className="pl-5"><span className="text-cyan-400">name:</span> <span className="text-green-400">"Yazan Mohammad"</span><span className="text-white">,</span></div>
                            <div className="pl-5"><span className="text-cyan-400">role:</span> <span className="text-green-400">"Software Engineer"</span><span className="text-white">,</span></div>
                            <div className="pl-5">
                                <span className="text-cyan-400">skills: </span>
                                <span className="text-yellow-400">[</span>
                                <span className="text-green-400">{displaySkills}</span>
                                <span className="text-yellow-400">]</span>
                                <span className="text-white">,</span>
                            </div>
                            <div className="pl-5"><span className="text-cyan-400">passionate:</span> <span className="text-purple-400">true</span><span className="text-white">,</span></div>
                            <div className="pl-5"><span className="text-cyan-400">hardWorker:</span> <span className="text-purple-400">true</span><span className="text-white">,</span></div>
                            <div className="pl-5"><span className="text-cyan-400">quickLearner:</span> <span className="text-purple-400">true</span><span className="text-white">,</span></div>
                            <div className="pl-5"><span className="text-cyan-400">hobbies:</span> <span className="text-yellow-400">["Coding", "Gaming", "Coffee"]</span><span className="text-white">,</span></div>
                            <div><span className="text-yellow-400">{"}"}</span></div>
                            <div className="pt-1 text-slate-500">{"// Ready to build something amazing"}</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Skill List */}
            <Card className="bg-slate-900/60 border-cyan-500/20">
                <CardHeader>
                    <CardTitle className="text-slate-200">Skills</CardTitle>
                    <CardDescription className="text-slate-500">
                        Check the box to show a skill in the hero section. Reorder with arrows.
                        {heroSkills.length > 0 && (
                            <span className="ml-2 text-cyan-400">{heroSkills.length} selected for hero.</span>
                        )}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Add form */}
                    <form onSubmit={addSkill} className="flex gap-3">
                        <Input
                            value={newSkillName}
                            onChange={e => setNewSkillName(e.target.value)}
                            placeholder="New skill (e.g. Next.js)"
                            className="max-w-xs bg-slate-800/50 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:border-cyan-500/50"
                            disabled={adding}
                        />
                        <Button
                            type="submit"
                            disabled={adding || !newSkillName.trim()}
                            className="bg-cyan-600 hover:bg-cyan-500 text-white border-0"
                        >
                            {adding ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                            Add
                        </Button>
                    </form>

                    {/* Skill rows */}
                    <div className="space-y-2">
                        {skills.length === 0 && (
                            <p className="text-slate-500 text-sm text-center py-8 bg-slate-800/20 rounded-lg border border-slate-700/50">
                                No skills yet. Add one above.
                            </p>
                        )}
                        {skills.map((skill, index) => (
                            <div
                                key={skill.id}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                                    skill.showInHero
                                        ? "bg-cyan-500/5 border-cyan-500/30"
                                        : "bg-slate-800/30 border-slate-700/50"
                                }`}
                            >
                                {/* Checkbox */}
                                <button
                                    onClick={() => toggleHero(skill.id, skill.showInHero)}
                                    disabled={toggling === skill.id}
                                    title={skill.showInHero ? "Remove from hero" : "Show in hero"}
                                    className={`relative w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                                        skill.showInHero
                                            ? "bg-cyan-500 border-cyan-500"
                                            : "bg-transparent border-slate-600 hover:border-slate-400"
                                    }`}
                                >
                                    {toggling === skill.id ? (
                                        <Loader2 className="w-3 h-3 animate-spin text-white" />
                                    ) : skill.showInHero ? (
                                        <Check className="w-3 h-3 text-white" />
                                    ) : null}
                                </button>

                                {/* Order controls */}
                                <div className="flex flex-col gap-0.5 shrink-0">
                                    <button
                                        onClick={() => moveSkill(index, "up")}
                                        disabled={index === 0}
                                        className="p-0.5 rounded text-slate-500 hover:text-slate-200 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <ChevronUp className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        onClick={() => moveSkill(index, "down")}
                                        disabled={index === skills.length - 1}
                                        className="p-0.5 rounded text-slate-500 hover:text-slate-200 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <ChevronDown className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                {/* Name / edit input */}
                                {editingId === skill.id ? (
                                    <Input
                                        ref={editInputRef}
                                        value={editingName}
                                        onChange={e => setEditingName(e.target.value)}
                                        onKeyDown={e => {
                                            if (e.key === "Enter") saveEdit(skill.id);
                                            if (e.key === "Escape") setEditingId(null);
                                        }}
                                        className="h-7 text-sm flex-1 bg-slate-700 border-slate-600 text-slate-200 focus:border-cyan-500/50"
                                    />
                                ) : (
                                    <span className={`flex-1 text-sm font-medium ${skill.showInHero ? "text-slate-100" : "text-slate-400"}`}>
                                        {skill.name}
                                    </span>
                                )}

                                {/* Actions */}
                                <div className="flex items-center gap-1 shrink-0">
                                    {editingId === skill.id ? (
                                        <Button
                                            size="sm"
                                            onClick={() => saveEdit(skill.id)}
                                            disabled={saving === skill.id}
                                            className="h-7 px-2 bg-emerald-600 hover:bg-emerald-500 text-white border-0"
                                        >
                                            {saving === skill.id
                                                ? <Loader2 className="w-3 h-3 animate-spin" />
                                                : <Check className="w-3 h-3" />
                                            }
                                        </Button>
                                    ) : (
                                        <button
                                            onClick={() => startEdit(skill)}
                                            className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                                        >
                                            <Pencil className="w-3.5 h-3.5" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteSkill(skill.id)}
                                        disabled={deleting === skill.id}
                                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
                                    >
                                        {deleting === skill.id
                                            ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                            : <X className="w-3.5 h-3.5" />
                                        }
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
