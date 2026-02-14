"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Save } from "lucide-react";
import { toast } from "sonner";

interface AvailabilityFormProps {
    initialAvailability: {
        isAvailable: boolean;
        status: string;
        message: string;
    };
}

export function AvailabilityForm({ initialAvailability }: AvailabilityFormProps) {
    const [availability, setAvailability] = useState(initialAvailability);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("/api/admin/availability", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(availability),
            });

            if (response.ok) {
                toast.success("Availability updated successfully!");
            } else {
                toast.error("Failed to update availability");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-cyan-500/20">
                <div className="space-y-0.5">
                    <Label htmlFor="isAvailable" className="text-slate-300 text-base">Available for Work</Label>
                    <p className="text-sm text-slate-400">Toggle your availability status</p>
                </div>
                <Switch
                    id="isAvailable"
                    checked={availability.isAvailable}
                    onCheckedChange={(checked) => setAvailability({ ...availability, isAvailable: checked })}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="status" className="text-slate-300">Status Text</Label>
                <Input
                    id="status"
                    value={availability.status}
                    onChange={(e) => setAvailability({ ...availability, status: e.target.value })}
                    placeholder="e.g., Open to opportunities"
                    className="bg-slate-800 border-cyan-500/20 text-slate-200"
                />
                <p className="text-xs text-slate-400">This appears in the availability badge on your hero section</p>
            </div>

            <div className="space-y-2">
                <Label htmlFor="message" className="text-slate-300">Message (Optional)</Label>
                <Textarea
                    id="message"
                    value={availability.message}
                    onChange={(e) => setAvailability({ ...availability, message: e.target.value })}
                    placeholder="Add additional context about your availability..."
                    rows={3}
                    className="bg-slate-800 border-cyan-500/20 text-slate-200"
                />
            </div>

            <Button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500"
            >
                <Save className="mr-2 h-4 w-4" />
                {loading ? "Saving..." : "Save Availability"}
            </Button>
        </form>
    );
}
