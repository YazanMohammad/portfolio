import { prisma } from "@/lib/db";
import { Settings as SettingsIcon, BarChart3, Briefcase } from "lucide-react";
import { StatsForm } from "@/components/admin/StatsForm";
import { AvailabilityForm } from "@/components/admin/AvailabilityForm";

export const revalidate = 0;

export default async function AdminSettingsPage() {
    // Fetch or create stats
    let stats = await prisma.siteStats.findFirst();
    if (!stats) {
        stats = await prisma.siteStats.create({
            data: {
                id: "default",
                yearsExperience: 0,
                projectsCompleted: 0,
                technologiesMastered: 0,
                githubContributions: 0,
            },
        });
    }

    // Fetch or create availability
    let availability = await prisma.availabilityStatus.findFirst();
    if (!availability) {
        availability = await prisma.availabilityStatus.create({
            data: {
                id: "default",
                isAvailable: true,
                status: "Open to opportunities",
            },
        });
    }

    return (
        <div className="space-y-8">
            {/* Header section */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900/80 to-slate-800/50 border border-cyan-500/10 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                        <SettingsIcon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                            Settings
                        </h1>
                        <p className="text-slate-400 mt-1">Manage site statistics and availability status</p>
                    </div>
                </div>
            </div>

            {/* Site Stats Section */}
            <div className="rounded-xl border border-cyan-500/10 bg-slate-900/60 backdrop-blur-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                        <BarChart3 className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-200">Site Statistics</h2>
                        <p className="text-sm text-slate-400">Update the stats shown on your homepage</p>
                    </div>
                </div>
                <StatsForm
                    initialStats={{
                        yearsExperience: stats.yearsExperience,
                        projectsCompleted: stats.projectsCompleted,
                        technologiesMastered: stats.technologiesMastered,
                        githubContributions: stats.githubContributions,
                    }}
                />
            </div>

            {/* Availability Status Section */}
            <div className="rounded-xl border border-cyan-500/10 bg-slate-900/60 backdrop-blur-sm p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                        <Briefcase className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-200">Availability Status</h2>
                        <p className="text-sm text-slate-400">Set your current hiring availability</p>
                    </div>
                </div>
                <AvailabilityForm
                    initialAvailability={{
                        isAvailable: availability.isAvailable,
                        status: availability.status,
                        message: availability.message || "",
                    }}
                />
            </div>
        </div>
    );
}
