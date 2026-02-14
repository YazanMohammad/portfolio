import { NextResponse } from "next/server";
import { getRepositories } from "@/lib/github";

export async function GET() {
    try {
        const username = process.env.GITHUB_USERNAME || "yazan-username";
        const repos = await getRepositories(username);
        return NextResponse.json(repos);
    } catch (error) {
        console.error("API error:", error);
        return NextResponse.json({ error: "Failed to fetch repos" }, { status: 500 });
    }
}
