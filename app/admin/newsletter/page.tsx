import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { prisma } from "@/lib/db";
import { Mail, CheckCircle, XCircle, Download } from "lucide-react";
import { NewsletterSubscriber } from "@prisma/client";

export const revalidate = 0;

export default async function AdminNewsletterPage() {
    const subscribers = await prisma.newsletterSubscriber.findMany({
        orderBy: { createdAt: "desc" },
    });

    const activeCount = subscribers.filter(s => s.isActive).length;
    const totalCount = subscribers.length;

    return (
        <div className="space-y-8">
            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900/80 to-slate-800/50 border border-cyan-500/10 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                        <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                            Newsletter Subscribers
                        </h1>
                        <p className="text-slate-400 mt-1">
                            {activeCount} active of {totalCount} total subscribers
                        </p>
                    </div>
                </div>
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 border border-green-400/30">
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>

            {/* Subscribers Table */}
            <div className="rounded-xl border border-cyan-500/10 bg-slate-900/60 overflow-hidden backdrop-blur-sm">
                <Table>
                    <TableHeader>
                        <TableRow className="border-cyan-500/10 hover:bg-transparent">
                            <TableHead className="text-slate-300 font-semibold">Email</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Name</TableHead>
                            <TableHead className="w-[100px] text-slate-300 font-semibold">Status</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Source</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Subscribed</TableHead>
                            <TableHead className="text-slate-300 font-semibold">Confirmed</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {subscribers.length === 0 && (
                            <TableRow className="border-cyan-500/10">
                                <TableCell colSpan={6} className="text-center h-24 text-slate-500">
                                    No subscribers yet. Share your newsletter form to get your first subscriber!
                                </TableCell>
                            </TableRow>
                        )}
                        {subscribers.map((subscriber: NewsletterSubscriber) => (
                            <TableRow key={subscriber.id} className="border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                                <TableCell className="font-medium text-slate-200">{subscriber.email}</TableCell>
                                <TableCell className="text-slate-400">{subscriber.name || "-"}</TableCell>
                                <TableCell>
                                    {subscriber.isActive ? (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-green-500/10 text-green-400 text-xs">
                                            <CheckCircle className="w-3 h-3" /> Active
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-red-500/10 text-red-400 text-xs">
                                            <XCircle className="w-3 h-3" /> Inactive
                                        </span>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <span className="px-2 py-1 rounded-md bg-slate-800 text-slate-300 text-xs">
                                        {subscriber.source || "website"}
                                    </span>
                                </TableCell>
                                <TableCell className="text-slate-400 text-sm">
                                    {new Date(subscriber.createdAt).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-slate-400 text-sm">
                                    {subscriber.confirmedAt
                                        ? new Date(subscriber.confirmedAt).toLocaleDateString()
                                        : <span className="text-amber-400">Pending</span>
                                    }
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
