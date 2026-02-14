"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MailOpen, Trash2, ExternalLink, Clock, User, AtSign } from "lucide-react";

interface ContactMessage {
    id: string;
    name: string;
    email: string;
    subject: string | null;
    message: string;
    ip: string | null;
    isRead: boolean;
    createdAt: string;
}

interface MessageManagerProps {
    initialMessages: ContactMessage[];
}

export function MessageManager({ initialMessages }: MessageManagerProps) {
    const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
    const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
    const [loading, setLoading] = useState<string | null>(null);

    const markAsRead = async (id: string) => {
        setLoading(id);
        try {
            await fetch(`/api/messages/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isRead: true }),
            });
            setMessages(messages.map(m => m.id === id ? { ...m, isRead: true } : m));
        } catch (error) {
            console.error("Failed to mark as read:", error);
        }
        setLoading(null);
    };

    const deleteMessage = async (id: string) => {
        if (!confirm("Are you sure you want to delete this message?")) return;
        setLoading(id);
        try {
            await fetch(`/api/messages/${id}`, { method: "DELETE" });
            setMessages(messages.filter(m => m.id !== id));
            if (selectedMessage?.id === id) setSelectedMessage(null);
        } catch (error) {
            console.error("Failed to delete:", error);
        }
        setLoading(null);
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const unreadCount = messages.filter(m => !m.isRead).length;

    return (
        <div className="space-y-6">
            {/* Header Stats */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h2 className="text-xl font-semibold text-slate-200">Contact Messages</h2>
                    {unreadCount > 0 && (
                        <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-medium">
                            {unreadCount} unread
                        </span>
                    )}
                </div>
                <p className="text-sm text-slate-500">{messages.length} total messages</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Message List */}
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                    {messages.length === 0 ? (
                        <Card className="bg-slate-900/60 border-slate-700/50">
                            <CardContent className="flex flex-col items-center justify-center py-12">
                                <Mail className="w-12 h-12 text-slate-600 mb-4" />
                                <p className="text-slate-500">No messages yet</p>
                            </CardContent>
                        </Card>
                    ) : (
                        messages.map((message) => (
                            <Card
                                key={message.id}
                                className={`bg-slate-900/60 border cursor-pointer transition-all hover:border-cyan-500/40 ${selectedMessage?.id === message.id
                                        ? "border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                                        : message.isRead
                                            ? "border-slate-700/50"
                                            : "border-cyan-500/30"
                                    }`}
                                onClick={() => {
                                    setSelectedMessage(message);
                                    if (!message.isRead) markAsRead(message.id);
                                }}
                            >
                                <CardContent className="p-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-3 min-w-0">
                                            <div className={`p-2 rounded-lg ${message.isRead ? "bg-slate-800" : "bg-cyan-500/10"}`}>
                                                {message.isRead ? (
                                                    <MailOpen className="w-4 h-4 text-slate-500" />
                                                ) : (
                                                    <Mail className="w-4 h-4 text-cyan-400" />
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <p className={`font-medium truncate ${message.isRead ? "text-slate-400" : "text-slate-200"}`}>
                                                    {message.name}
                                                </p>
                                                <p className="text-sm text-slate-500 truncate">{message.subject || "No subject"}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <span className="text-xs text-slate-600">{formatDate(message.createdAt)}</span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-slate-500 hover:text-red-400 hover:bg-red-500/10"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deleteMessage(message.id);
                                                }}
                                                disabled={loading === message.id}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>

                {/* Message Detail */}
                <Card className="bg-slate-900/60 border-slate-700/50 h-fit lg:sticky lg:top-4">
                    {selectedMessage ? (
                        <>
                            <CardHeader className="border-b border-slate-700/50">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <CardTitle className="text-lg text-slate-200">
                                            {selectedMessage.subject || "No subject"}
                                        </CardTitle>
                                        <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                                            <Clock className="w-3 h-3" />
                                            {formatDate(selectedMessage.createdAt)}
                                        </p>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                                        asChild
                                    >
                                        <a href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || "Your message"}`}>
                                            <ExternalLink className="w-4 h-4 mr-2" />
                                            Reply
                                        </a>
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4">
                                {/* Sender Info */}
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
                                        <User className="w-4 h-4 text-emerald-400" />
                                        <span className="text-sm text-slate-300">{selectedMessage.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
                                        <AtSign className="w-4 h-4 text-cyan-400" />
                                        <span className="text-sm text-slate-300">{selectedMessage.email}</span>
                                    </div>
                                </div>

                                {/* Message Content */}
                                <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/30">
                                    <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
                                        {selectedMessage.message}
                                    </p>
                                </div>

                                {/* IP Info */}
                                {selectedMessage.ip && (
                                    <p className="text-xs text-slate-600">
                                        Sent from IP: {selectedMessage.ip}
                                    </p>
                                )}
                            </CardContent>
                        </>
                    ) : (
                        <CardContent className="flex flex-col items-center justify-center py-16">
                            <MailOpen className="w-12 h-12 text-slate-600 mb-4" />
                            <p className="text-slate-500">Select a message to view</p>
                        </CardContent>
                    )}
                </Card>
            </div>
        </div>
    );
}
