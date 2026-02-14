import Link from "next/link";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth-actions";
import { ShieldAlert, FolderKanban, ExternalLink, LogOut, Terminal } from "lucide-react";

export function AdminNav() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl">
            {/* Gradient line at top */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

            <div className="container mx-auto px-4 md:px-8 flex h-16 items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/admin" className="font-bold text-lg flex items-center gap-2 group">
                        <div className="p-1.5 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 group-hover:border-cyan-400/50 transition-all group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                            <Terminal className="w-4 h-4 text-cyan-400" />
                        </div>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">Command Center</span>
                    </Link>
                    <div className="hidden md:flex gap-1">
                        <Link href="/admin/projects" className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-all flex items-center gap-2">
                            <FolderKanban className="w-4 h-4" />
                            Projects
                        </Link>
                        <Link href="/" target="_blank" className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-all flex items-center gap-2">
                            <ExternalLink className="w-4 h-4" />
                            View Site
                        </Link>
                    </div>
                </div>
                <form action={logout}>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-slate-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/30 transition-all flex items-center gap-2"
                    >
                        <LogOut className="w-4 h-4" />
                        <span className="hidden sm:inline">Logout</span>
                    </Button>
                </form>
            </div>
        </nav>
    );
}

