import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { aggregateOpenCodeUsage } from "@/lib/opencode-usage";

export async function GET() {
    try {
        const rows = await prisma.openCodeUsageDaily.findMany({
            select: {
                day: true,
                provider: true,
                model: true,
                requests: true,
                inputTokens: true,
                outputTokens: true,
                reasoningTokens: true,
                cacheReadTokens: true,
                cacheWriteTokens: true,
            },
            orderBy: { day: "asc" },
        });

        return NextResponse.json(aggregateOpenCodeUsage(rows));
    } catch (err) {
        console.error("Failed to load OpenCode usage from database:", err);
        return NextResponse.json(
            { error: "Failed to load OpenCode usage" },
            { status: 500 }
        );
    }
}
