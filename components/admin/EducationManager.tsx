"use strict";
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, GraduationCap } from "lucide-react";
import { toast } from "sonner";

interface Education {
    id: string;
    degree: string;
    school: string;
    description: string;
    startDate: string;
    endDate?: string | null;
    logoUrl?: string | null;
}

interface EducationManagerProps {
    initialData: Education[];
}

export function EducationManager({ initialData }: EducationManagerProps) {
    const [education, setEducation] = useState<Education[]>(initialData);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState<string | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        degree: "",
        school: "",
        description: "",
        startDate: "",
        endDate: "",
        logoUrl: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/education", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    endDate: formData.endDate || null,
                }),
            });

            if (!res.ok) throw new Error("Failed to add education");

            const newEdu = await res.json();
            setEducation([newEdu, ...education]);
            setFormData({
                degree: "",
                school: "",
                description: "",
                startDate: "",
                endDate: "",
                logoUrl: "",
            });
        } catch (error) {
            console.error(error);
            toast.error("Failed to add education");
        } finally {
            setLoading(false);
        }
    };

    const deleteEducation = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        setDeleting(id);
        try {
            const res = await fetch(`/api/education/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete");
            setEducation(education.filter((e) => e.id !== id));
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
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Education
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4 border-b border-white/10 pb-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Degree</Label>
                            <Input
                                value={formData.degree}
                                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                                placeholder="BSc Computer Science"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>School</Label>
                            <Input
                                value={formData.school}
                                onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                                placeholder="University of Tech"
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
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Describe your studies..."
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
                        {loading ? "Adding..." : <><Plus className="w-4 h-4 mr-2" /> Add Education</>}
                    </Button>
                </form>

                <div className="space-y-4">
                    <AnimatePresence>
                        {education.map((edu) => (
                            <motion.div
                                key={edu.id}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex items-start justify-between p-4 rounded-lg bg-slate-900/50 border border-white/5"
                            >
                                <div>
                                    <h4 className="font-medium text-lg">{edu.degree}</h4>
                                    <p className="text-sm text-primary">{edu.school}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {new Date(edu.startDate).toLocaleDateString()} - {edu.endDate ? new Date(edu.endDate).toLocaleDateString() : "Present"}
                                    </p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => deleteEducation(edu.id)}
                                    disabled={deleting === edu.id}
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
