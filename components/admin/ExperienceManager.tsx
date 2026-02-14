"use strict";
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Briefcase } from "lucide-react";
import { toast } from "sonner";

interface Experience {
    id: string;
    position: string;
    company: string;
    description: string;
    startDate: string;
    endDate?: string | null;
    current: boolean;
    logoUrl?: string | null;
}

interface ExperienceManagerProps {
    initialData: Experience[];
}

export function ExperienceManager({ initialData }: ExperienceManagerProps) {
    const [experiences, setExperiences] = useState<Experience[]>(initialData);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState<string | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        position: "",
        company: "",
        description: "",
        startDate: "",
        endDate: "",
        current: false,
        logoUrl: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/experience", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    endDate: formData.current ? null : formData.endDate,
                }),
            });

            if (!res.ok) throw new Error("Failed to add experience");

            const newExp = await res.json();
            setExperiences([newExp, ...experiences]);
            setFormData({
                position: "",
                company: "",
                description: "",
                startDate: "",
                endDate: "",
                current: false,
                logoUrl: "",
            });
        } catch (error) {
            console.error(error);
            toast.error("Failed to add experience");
        } finally {
            setLoading(false);
        }
    };

    const deleteExperience = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        setDeleting(id);
        try {
            const res = await fetch(`/api/experience/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete");
            setExperiences(experiences.filter((e) => e.id !== id));
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete");
        } finally {
            setDeleting(null);
        }
    };

    return (
        <Card className="glass-card">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Experience
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4 border-b border-white/10 pb-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Position</Label>
                            <Input
                                value={formData.position}
                                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                placeholder="Software Engineer"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Company</Label>
                            <Input
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                placeholder="Acme Corp"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Start Date</Label>
                            <Input
                                type="date"
                                value={formData.startDate}
                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>End Date</Label>
                            <Input
                                type="date"
                                value={formData.endDate}
                                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                disabled={formData.current}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="currentRole"
                            checked={formData.current}
                            onChange={(e) => setFormData({ ...formData, current: e.target.checked })}
                            className="rounded border-white/20 bg-transparent text-primary focus:ring-primary"
                        />
                        <Label htmlFor="currentRole">I currently work here</Label>
                    </div>

                    <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Describe your role..."
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Logo URL (Optional)</Label>
                        <Input
                            value={formData.logoUrl}
                            onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                            placeholder="https://..."
                        />
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? "Adding..." : <><Plus className="w-4 h-4 mr-2" /> Add Experience</>}
                    </Button>
                </form>

                <div className="space-y-4">
                    <AnimatePresence>
                        {experiences.map((exp) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex items-start justify-between p-4 rounded-lg bg-slate-900/50 border border-white/5"
                            >
                                <div>
                                    <h4 className="font-medium text-lg">{exp.position}</h4>
                                    <p className="text-sm text-primary">{exp.company}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {new Date(exp.startDate).toLocaleDateString()} - {exp.current ? "Present" : exp.endDate ? new Date(exp.endDate).toLocaleDateString() : ""}
                                    </p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => deleteExperience(exp.id)}
                                    disabled={deleting === exp.id}
                                    className="text-red-500 hover:text-red-400 hover:bg-red-500/10"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
