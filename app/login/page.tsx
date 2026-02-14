"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/auth-actions";
import { Shield } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [errorMessage, dispatch, isPending] = useActionState(
        authenticate,
        undefined
    );

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />

            <div className="w-full max-w-md p-8 glass-card rounded-2xl relative z-10">
                <div className="text-center mb-8">
                    <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4">
                        <Shield className="w-8 h-8" />
                    </div>
                    <h1 className="text-2xl font-bold">Admin Portal</h1>
                    <p className="text-muted-foreground mt-2">Sign in to manage your portfolio</p>
                </div>

                <form action={dispatch} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Username</label>
                        <input
                            type="text"
                            name="username"
                            required
                            className="w-full h-11 rounded-lg bg-slate-900/50 border border-border px-4 focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                            placeholder="root or admin"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium">Password</label>
                            <Link href="/reset-password" className="text-xs text-primary hover:underline">
                                Forgot Password?
                            </Link>
                        </div>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full h-11 rounded-lg bg-slate-900/50 border border-border px-4 focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    <div
                        className="flex h-8 items-end space-x-1"
                        aria-live="polite"
                        aria-atomic="true"
                    >
                        {errorMessage && (
                            <p className="text-sm text-red-500 font-medium w-full text-center">
                                {errorMessage}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full h-11 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                        {isPending ? "Signing in..." : "Sign in"}
                    </button>
                </form>
            </div>
        </div>
    );
}
