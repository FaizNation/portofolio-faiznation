import "dotenv/config";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const dbPath =
    process.env.OPENCODE_DB_PATH ||
    path.join(os.homedir(), ".local", "share", "opencode", "opencode.db");

if (!fs.existsSync(dbPath)) {
    console.error(`OpenCode SQLite database not found at: ${dbPath}`);
    process.exit(1);
}

if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set.");
    process.exit(1);
}

const sqlite = new DatabaseSync(dbPath, { readOnly: true });
const rows = sqlite
    .prepare(
        `
        SELECT
            date(time_created / 1000, 'unixepoch') AS day,
            COALESCE(json_extract(data, '$.model.providerID'), 'unknown') AS provider,
            COALESCE(json_extract(data, '$.model.id'), 'unknown') AS model,
            COUNT(*) AS requests,
            SUM(COALESCE(json_extract(data, '$.tokens.input'), 0)) AS inputTokens,
            SUM(COALESCE(json_extract(data, '$.tokens.output'), 0)) AS outputTokens,
            SUM(COALESCE(json_extract(data, '$.tokens.reasoning'), 0)) AS reasoningTokens,
            SUM(COALESCE(json_extract(data, '$.tokens.cache.read'), 0)) AS cacheReadTokens,
            SUM(COALESCE(json_extract(data, '$.tokens.cache.write'), 0)) AS cacheWriteTokens
        FROM session_message
        WHERE type = 'assistant'
          AND json_extract(data, '$.tokens') IS NOT NULL
        GROUP BY day, provider, model
        ORDER BY day ASC
        `
    )
    .all();

sqlite.close();

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

try {
    await Promise.all(
        rows.map((r) =>
            prisma.openCodeUsageDaily.upsert({
                where: {
                    day_provider_model: {
                        day: String(r.day),
                        provider: String(r.provider),
                        model: String(r.model),
                    },
                },
                create: {
                    day: String(r.day),
                    provider: String(r.provider),
                    model: String(r.model),
                    requests: Number(r.requests),
                    inputTokens: BigInt(r.inputTokens),
                    outputTokens: BigInt(r.outputTokens),
                    reasoningTokens: BigInt(r.reasoningTokens),
                    cacheReadTokens: BigInt(r.cacheReadTokens),
                    cacheWriteTokens: BigInt(r.cacheWriteTokens),
                },
                update: {
                    requests: Number(r.requests),
                    inputTokens: BigInt(r.inputTokens),
                    outputTokens: BigInt(r.outputTokens),
                    reasoningTokens: BigInt(r.reasoningTokens),
                    cacheReadTokens: BigInt(r.cacheReadTokens),
                    cacheWriteTokens: BigInt(r.cacheWriteTokens),
                },
            })
        )
    );

    const activeDays = new Set(rows.map((r) => r.day)).size;
    const totalTokens = rows.reduce(
        (acc, r) =>
            acc +
            Number(r.inputTokens) +
            Number(r.outputTokens) +
            Number(r.reasoningTokens) +
            Number(r.cacheReadTokens) +
            Number(r.cacheWriteTokens),
        0
    );

    console.log(
        `Synced ${rows.length} rows (${activeDays} active days, ${(totalTokens / 1e6).toFixed(1)}M tokens) from ${dbPath}`
    );
} finally {
    await prisma.$disconnect();
    await pool.end();
}
