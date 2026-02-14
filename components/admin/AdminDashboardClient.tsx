"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, Folder, Code2, Briefcase, GraduationCap, LayoutDashboard, Star, FileText, Mail, MessageSquareQuote, Newspaper, BookOpen, Settings as SettingsIcon } from "lucide-react";
import { RepoManager } from "@/components/admin/RepoManager";
import { SkillManager } from "@/components/admin/SkillManager";
import { ExperienceManager } from "@/components/admin/ExperienceManager";
import { EducationManager } from "@/components/admin/EducationManager";
import { ResumeManager } from "@/components/admin/ResumeManager";
import { MessageManager } from "@/components/admin/MessageManager";

interface AdminDashboardClientProps {
    stats: {
        customProjectsCount: number;
        reposLength: number;
        totalStars: number;
    };
    data: {
        repos: any[];
        skills: any[];
        experience: any[];
        education: any[];
        messages: any[];
    };
}

export function AdminDashboardClient({ stats, data }: AdminDashboardClientProps) {
    return (
        <Tabs defaultValue="overview" className="space-y-8">
            {/* Premium Tabs Bar */}
            <div className="rounded-xl bg-slate-900/60 p-1.5 border border-cyan-500/10 backdrop-blur-sm shadow-[0_0_30px_rgba(6,182,212,0.05)]">
                <TabsList className="grid w-full grid-cols-7 h-auto p-0 bg-transparent gap-1">

                    <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/40 data-[state=active]:shadow-[0_0_10px_rgba(6,182,212,0.2)] border border-transparent py-3 transition-all rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50">
                        <LayoutDashboard className="w-4 h-4 mr-2" /> <span className="hidden md:inline">Overview</span>
                    </TabsTrigger>
                    <TabsTrigger value="projects" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/40 data-[state=active]:shadow-[0_0_10px_rgba(6,182,212,0.2)] border border-transparent py-3 transition-all rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50">
                        <Folder className="w-4 h-4 mr-2" /> <span className="hidden md:inline">Projects</span>
                    </TabsTrigger>
                    <TabsTrigger value="skills" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/40 data-[state=active]:shadow-[0_0_10px_rgba(6,182,212,0.2)] border border-transparent py-3 transition-all rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50">
                        <Code2 className="w-4 h-4 mr-2" /> <span className="hidden md:inline">Skills</span>
                    </TabsTrigger>
                    <TabsTrigger value="experience" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/40 data-[state=active]:shadow-[0_0_10px_rgba(6,182,212,0.2)] border border-transparent py-3 transition-all rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50">
                        <Briefcase className="w-4 h-4 mr-2" /> <span className="hidden md:inline">Experience</span>
                    </TabsTrigger>
                    <TabsTrigger value="education" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/40 data-[state=active]:shadow-[0_0_10px_rgba(6,182,212,0.2)] border border-transparent py-3 transition-all rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50">
                        <GraduationCap className="w-4 h-4 mr-2" /> <span className="hidden md:inline">Education</span>
                    </TabsTrigger>
                    <TabsTrigger value="resume" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-cyan-400 data-[state=active]:border-cyan-500/40 data-[state=active]:shadow-[0_0_10px_rgba(6,182,212,0.2)] border border-transparent py-3 transition-all rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50">
                        <FileText className="w-4 h-4 mr-2" /> <span className="hidden md:inline">CV</span>
                    </TabsTrigger>
                    <TabsTrigger value="messages" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500/20 data-[state=active]:to-cyan-500/20 data-[state=active]:text-emerald-400 data-[state=active]:border-emerald-500/40 data-[state=active]:shadow-[0_0_10px_rgba(16,185,129,0.2)] border border-transparent py-3 transition-all rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50">
                        <Mail className="w-4 h-4 mr-2" /> <span className="hidden md:inline">Messages</span>
                    </TabsTrigger>
                </TabsList>
            </div>

            <TabsContent value="overview" className="space-y-6 animate-in fade-in-50 duration-500">
                {/* Quick Links to New Admin Pages */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
                    <a href="/admin/testimonials" className="group block">
                        <Card className="relative overflow-hidden bg-slate-900/60 border-blue-500/20 hover:border-blue-500/40 transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] cursor-pointer">
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                                    <MessageSquareQuote className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-200">Testimonials</p>
                                    <p className="text-xs text-slate-400">Manage reviews</p>
                                </div>
                            </CardContent>
                        </Card>
                    </a>
                    <a href="/admin/blog" className="group block">
                        <Card className="relative overflow-hidden bg-slate-900/60 border-purple-500/20 hover:border-purple-500/40 transition-all hover:shadow-[0_0_30px_rgba(147,51,234,0.1)] cursor-pointer">
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                                    <Newspaper className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-200">Blog Posts</p>
                                    <p className="text-xs text-slate-400">Manage articles</p>
                                </div>
                            </CardContent>
                        </Card>
                    </a>
                    <a href="/admin/case-studies" className="group block">
                        <Card className="relative overflow-hidden bg-slate-900/60 border-green-500/20 hover:border-green-500/40 transition-all hover:shadow-[0_0_30px_rgba(34,197,94,0.1)] cursor-pointer">
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-green-500/10 text-green-400">
                                    <BookOpen className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-200">Case Studies</p>
                                    <p className="text-xs text-slate-400">Project details</p>
                                </div>
                            </CardContent>
                        </Card>
                    </a>
                    <a href="/admin/settings" className="group block">
                        <Card className="relative overflow-hidden bg-slate-900/60 border-amber-500/20 hover:border-amber-500/40 transition-all hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] cursor-pointer">
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                                    <SettingsIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-200">Settings</p>
                                    <p className="text-xs text-slate-400">Stats & Status</p>
                                </div>
                            </CardContent>
                        </Card>
                    </a>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Custom Projects Card */}
                    <Card className="relative overflow-hidden bg-slate-900/60 border-cyan-500/20 hover:border-cyan-500/40 transition-all group hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
                            <CardTitle className="text-sm font-medium text-slate-400">Custom Projects</CardTitle>
                            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                                <Folder className="h-4 w-4" />
                            </div>
                        </CardHeader>
                        <CardContent className="relative">
                            <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">{stats.customProjectsCount}</div>
                            <p className="text-xs text-slate-500 mt-1">Manually added projects</p>
                        </CardContent>
                    </Card>

                    {/* GitHub Repos Card */}
                    <Card className="relative overflow-hidden bg-slate-900/60 border-purple-500/20 hover:border-purple-500/40 transition-all group hover:shadow-[0_0_30px_rgba(147,51,234,0.1)]">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
                            <CardTitle className="text-sm font-medium text-slate-400">GitHub Repos</CardTitle>
                            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                                <Github className="h-4 w-4" />
                            </div>
                        </CardHeader>
                        <CardContent className="relative">
                            <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">{stats.reposLength}</div>
                            <p className="text-xs text-slate-500 mt-1">Connected repositories</p>
                        </CardContent>
                    </Card>

                    {/* Total Stars Card */}
                    <Card className="relative overflow-hidden bg-slate-900/60 border-amber-500/20 hover:border-amber-500/40 transition-all group hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
                            <CardTitle className="text-sm font-medium text-slate-400">Total Stars</CardTitle>
                            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                                <Star className="h-4 w-4" />
                            </div>
                        </CardHeader>
                        <CardContent className="relative">
                            <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-400">{stats.totalStars}</div>
                            <p className="text-xs text-slate-500 mt-1">GitHub stargazers</p>
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>

            <TabsContent value="projects" className="animate-in fade-in-50 slide-in-from-left-5 duration-500">
                <RepoManager initialRepos={data.repos} />
            </TabsContent>

            <TabsContent value="skills" className="animate-in fade-in-50 slide-in-from-left-5 duration-500">
                <SkillManager initialSkills={data.skills} />
            </TabsContent>

            <TabsContent value="experience" className="animate-in fade-in-50 slide-in-from-left-5 duration-500">
                <ExperienceManager initialData={data.experience} />
            </TabsContent>

            <TabsContent value="education" className="animate-in fade-in-50 slide-in-from-left-5 duration-500">
                <EducationManager initialData={data.education} />
            </TabsContent>

            <TabsContent value="resume" className="animate-in fade-in-50 slide-in-from-left-5 duration-500">
                <ResumeManager />
            </TabsContent>

            <TabsContent value="messages" className="animate-in fade-in-50 slide-in-from-left-5 duration-500">
                <MessageManager initialMessages={data.messages} />
            </TabsContent>
        </Tabs>
    );
}
