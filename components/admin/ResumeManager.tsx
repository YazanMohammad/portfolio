"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Upload, Check } from "lucide-react";
import { uploadResume, getResumeUrl } from "@/actions/resume";

export function ResumeManager() {
    const [isUploading, setIsUploading] = useState(false);
    const [message, setMessage] = useState("");
    const [cvUrl, setCvUrl] = useState<string>("/cv.pdf"); // Fallback to local

    useEffect(() => {
        // Fetch the Supabase Storage URL on mount
        getResumeUrl().then(url => {
            if (url) setCvUrl(url);
        });
    }, []);

    const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsUploading(true);
        setMessage("");

        const formData = new FormData(e.currentTarget);
        const result = await uploadResume(formData);

        setIsUploading(false);
        setMessage(result.message);

        // Refresh the CV URL after successful upload
        if (result.success) {
            const newUrl = await getResumeUrl();
            if (newUrl) setCvUrl(newUrl + `?t=${Date.now()}`); // Cache bust
        }
    };

    return (
        <Card className="glass-card">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Resume Management
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <form onSubmit={handleUpload} className="flex flex-col gap-4">
                    <div className="grid w-full max-w-sm items-center gap-1.5">
                        <label htmlFor="resume" className="text-sm font-medium text-slate-300">
                            Upload new PDF (overwrites existing cv.pdf)
                        </label>
                        <Input id="resume" name="file" type="file" accept="application/pdf" required />
                    </div>
                    <Button type="submit" disabled={isUploading} className="w-fit">
                        {isUploading ? (
                            "Uploading..."
                        ) : (
                            <>
                                <Upload className="w-4 h-4 mr-2" />
                                Update Resume
                            </>
                        )}
                    </Button>
                </form>
                {message && (
                    <div className={`text-sm flex items-center gap-2 ${message.includes("success") ? "text-green-400" : "text-red-400"}`}>
                        {message.includes("success") && <Check className="w-4 h-4" />}
                        {message}
                    </div>
                )}

                <div className="pt-4 border-t border-white/10">
                    <p className="text-sm text-muted-foreground mb-2">Current File:</p>
                    <Button variant="outline" size="sm" asChild>
                        <a href={cvUrl} target="_blank" rel="noopener noreferrer">View Current CV</a>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

