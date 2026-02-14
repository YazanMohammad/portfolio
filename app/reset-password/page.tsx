"use client";

import { useActionState, useState } from "react";
import { requestPasswordReset, resetPassword } from "@/lib/auth-actions";
import { KeyRound, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ResetPasswordPage() {
    const [step, setStep] = useState<1 | 2>(1);
    const [requestState, requestDispatch, isRequestPending] = useActionState(
        requestPasswordReset,
        undefined
    );
    const [resetState, resetDispatch, isResetPending] = useActionState(
        resetPassword,
        undefined
    );

    // Auto-advance step if request successful
    if (step === 1 && requestState?.success) {
        setStep(2);
    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />

            <div className="w-full max-w-md p-8 glass-card rounded-2xl relative z-10">
                <Link href="/login" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                </Link>

                <div className="text-center mb-8">
                    <div className="inline-flex p-3 rounded-xl bg-purple-500/10 text-purple-400 mb-4">
                        <KeyRound className="w-8 h-8" />
                    </div>
                    <h1 className="text-2xl font-bold">Reset Password</h1>
                    <p className="text-muted-foreground mt-2">
                        {step === 1 ? "Enter your username to receive a reset token" : "Enter your token and new password"}
                    </p>
                </div>

                {step === 1 ? (
                    <form action={requestDispatch} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Username</label>
                            <input
                                type="text"
                                name="username"
                                required
                                className="w-full h-11 rounded-lg bg-slate-900/50 border border-border px-4 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all"
                                placeholder="root or admin"
                            />
                        </div>
                        {/* Success/Error Message */}
                        {requestState && (
                            <p className={`text-sm text-center ${requestState.success ? 'text-green-500' : 'text-red-500'}`}>
                                {requestState.message}
                            </p>
                        )}
                        <button
                            type="submit"
                            disabled={isRequestPending}
                            className="w-full h-11 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
                        >
                            {isRequestPending ? "Sending..." : "Send Reset Token"}
                        </button>
                    </form>
                ) : (
                    <form action={resetDispatch} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Reset Token</label>
                            <input
                                type="text"
                                name="token"
                                required
                                className="w-full h-11 rounded-lg bg-slate-900/50 border border-border px-4 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all font-mono"
                                placeholder="Paste token here"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">New Password</label>
                            <input
                                type="password"
                                name="password"
                                required
                                className="w-full h-11 rounded-lg bg-slate-900/50 border border-border px-4 focus:ring-2 focus:ring-purple-500/50 outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        {/* Success/Error Message */}
                        {resetState && (
                            <div className="text-center">
                                <p className={`text-sm ${resetState.success ? 'text-green-500' : 'text-red-500'}`}>
                                    {resetState.message}
                                </p>
                                {resetState.success && (
                                    <Link href="/login" className="block mt-4 text-purple-400 hover:underline">
                                        Proceed to Login
                                    </Link>
                                )}
                            </div>
                        )}

                        {!resetState?.success && (
                            <button
                                type="submit"
                                disabled={isResetPending}
                                className="w-full h-11 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
                            >
                                {isResetPending ? "Resetting..." : "Reset Password"}
                            </button>
                        )}
                    </form>
                )}
            </div>
        </div>
    );
}
