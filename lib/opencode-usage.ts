export interface OpenCodeDay {
    date: string;
    tokens: number;
    requests: number;
    level: number;
}

export interface FavoriteModel {
    model: string;
    provider: string;
    tokens: number;
    requests: number;
}

export interface OpenCodeUsagePayload {
    years: string[];
    days: Array<{
        date: string;
        tokens: number;
        requests: number;
    }>;
    favoritesByYear: Record<string, FavoriteModel>;
}

export interface RawUsageRow {
    day: string;
    provider: string;
    model: string;
    requests: number;
    inputTokens: bigint | number;
    outputTokens: bigint | number;
    reasoningTokens: bigint | number;
    cacheReadTokens: bigint | number;
    cacheWriteTokens: bigint | number;
}

export function aggregateOpenCodeUsage(rows: RawUsageRow[]): OpenCodeUsagePayload {
    const dayMap = new Map<string, { tokens: number; requests: number }>();
    const modelByYear = new Map<string, Map<string, FavoriteModel>>();

    for (const row of rows) {
        const tokens =
            Number(row.inputTokens) +
            Number(row.outputTokens) +
            Number(row.reasoningTokens) +
            Number(row.cacheReadTokens) +
            Number(row.cacheWriteTokens);

        const dayEntry = dayMap.get(row.day) ?? { tokens: 0, requests: 0 };
        dayEntry.tokens += tokens;
        dayEntry.requests += row.requests;
        dayMap.set(row.day, dayEntry);

        const year = row.day.slice(0, 4);
        let yearModels = modelByYear.get(year);
        if (!yearModels) {
            yearModels = new Map();
            modelByYear.set(year, yearModels);
        }
        const key = `${row.provider}:${row.model}`;
        const modelEntry = yearModels.get(key) ?? {
            model: row.model,
            provider: row.provider,
            tokens: 0,
            requests: 0,
        };
        modelEntry.tokens += tokens;
        modelEntry.requests += row.requests;
        yearModels.set(key, modelEntry);
    }

    const days = Array.from(dayMap.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, val]) => ({ date, tokens: val.tokens, requests: val.requests }));

    const years = Array.from(new Set(days.map((d) => d.date.slice(0, 4))))
        .sort()
        .reverse();

    const favoritesByYear: Record<string, FavoriteModel> = {};
    for (const [year, models] of modelByYear) {
        let best: FavoriteModel | null = null;
        for (const m of models.values()) {
            if (
                !best ||
                m.tokens > best.tokens ||
                (m.tokens === best.tokens && m.requests > best.requests)
            ) {
                best = m;
            }
        }
        if (best) favoritesByYear[year] = best;
    }

    return { years, days, favoritesByYear };
}

export function formatTokens(tokens: number): string {
    if (tokens >= 1_000_000_000) {
        return `${(tokens / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
    }
    if (tokens >= 1_000_000) {
        return `${(tokens / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    }
    if (tokens >= 1_000) {
        return `${(tokens / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
    }
    return String(tokens);
}

export function buildYearHeatmapDays(
    year: string,
    activeDays: Array<{ date: string; tokens: number; requests: number }>
): OpenCodeDay[] {
    const byDate = new Map<string, { tokens: number; requests: number }>();
    let maxTokens = 0;

    for (const d of activeDays) {
        if (!d.date.startsWith(`${year}-`)) continue;
        byDate.set(d.date, { tokens: d.tokens, requests: d.requests });
        if (d.tokens > maxTokens) maxTokens = d.tokens;
    }

    const start = new Date(`${year}-01-01T00:00:00Z`);
    const end = new Date(`${year}-12-31T00:00:00Z`);
    const result: OpenCodeDay[] = [];

    for (let cur = new Date(start); cur <= end; cur.setUTCDate(cur.getUTCDate() + 1)) {
        const date = cur.toISOString().slice(0, 10);
        const entry = byDate.get(date);
        const tokens = entry?.tokens ?? 0;
        const requests = entry?.requests ?? 0;
        const level =
            tokens <= 0 || maxTokens <= 0
                ? 0
                : Math.min(4, Math.max(1, Math.ceil(Math.sqrt(tokens / maxTokens) * 4)));

        result.push({ date, tokens, requests, level });
    }

    return result;
}
