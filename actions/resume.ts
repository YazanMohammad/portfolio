"use server";

import { auth } from "@/auth";
import { supabaseAdmin, RESUME_BUCKET } from "@/lib/supabase";

export async function uploadResume(formData: FormData) {
    try {
        // Check if Supabase is configured
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY ||
            process.env.SUPABASE_SERVICE_ROLE_KEY === 'your-service-role-key-here') {
            return { success: false, message: "Supabase Storage not configured. Please add SUPABASE_SERVICE_ROLE_KEY to .env" };
        }

        const session = await auth();
        if (!session?.user) {
            return { success: false, message: "Unauthorized" };
        }

        const file = formData.get("file") as File | null;
        if (!file) {
            return { success: false, message: "No file provided" };
        }

        if (file.type !== "application/pdf") {
            return { success: false, message: "File must be a PDF" };
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        console.log("Uploading to Supabase Storage...", { bucket: RESUME_BUCKET, size: buffer.length });

        // Upload to Supabase Storage (overwrite existing cv.pdf)
        const { data, error } = await supabaseAdmin.storage
            .from(RESUME_BUCKET)
            .upload('cv.pdf', buffer, {
                contentType: 'application/pdf',
                upsert: true // Overwrite if exists
            });

        if (error) {
            console.error("Supabase upload error:", error);
            return { success: false, message: `Upload failed: ${error.message}` };
        }

        console.log("Upload successful:", data);
        return { success: true, message: "Resume updated successfully!" };
    } catch (error) {
        console.error("Upload error:", error);
        const message = error instanceof Error ? error.message : "Failed to upload file.";
        return { success: false, message };
    }
}

// Get the public URL for the resume
export async function getResumeUrl() {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
        return "/cv.pdf"; // Fallback to local file
    }

    const { data } = supabaseAdmin.storage
        .from(RESUME_BUCKET)
        .getPublicUrl('cv.pdf');

    return data.publicUrl;
}

