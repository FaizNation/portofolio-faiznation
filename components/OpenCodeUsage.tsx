"use client";

import { useEffect, useState } from "react";
import {
    buildYearHeatmapDays,
    formatTokens,
    type OpenCodeDay,
    type OpenCodeUsagePayload,
} from "@/lib/opencode-usage";

const heatmapLevels = [
    "bg-zinc-100 dark:bg-zinc-800",
    "bg-[#b6e3ff] dark:bg-[#0a3069]",
    "bg-[#54aeff] dark:bg-[#0550ae]",
    "bg-[#0969da] dark:bg-[#1f6feb]",
    "bg-[#0550ae] dark:bg-[#58a6ff]",
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

function glowDelay(date: string) {
    let hash = 0;
    for (const ch of date) hash = (hash * 31 + ch.charCodeAt(0)) % 1400;
    return `-${hash}ms`;
}

function OpenCodeHeatmap({ days }: { days: OpenCodeDay[] }) {
    const [hover, setHover] = useState<{ day: OpenCodeDay; x: number; y: number } | null>(null);

    const weeks: (OpenCodeDay | null)[][] = [];
    let week: (OpenCodeDay | null)[] = new Array(
        new Date(days[0].date + "T00:00:00").getDay()
    ).fill(null);

    for (const day of days) {
        week.push(day);
        if (week.length === 7) {
            weeks.push(week);
            week = [];
        }
    }
    if (week.length) {
        while (week.length < 7) week.push(null);
        weeks.push(week);
    }

    return (
        <>
            <div className="w-full overflow-x-auto">
                <div className="min-w-[560px]">
                    <div
                        className="grid grid-flow-col grid-rows-7 auto-cols-[1fr] gap-[3px]"
                        onMouseLeave={() => setHover(null)}
                    >
                        {weeks.flatMap((w, wi) =>
                            w.map((day, di) =>
                                day ? (
                                    <div
                                        key={day.date}
                                        aria-label={`${formatTokens(day.tokens)} OpenCode tokens on ${dateFormatter.format(new Date(day.date + "T00:00:00"))}`}
                                        onMouseEnter={(e) =>
                                            setHover({ day, x: e.clientX, y: e.clientY })
                                        }
                                        style={
                                            day.level === 4
                                                ? { animationDelay: glowDelay(day.date) }
                                                : undefined
                                        }
                                        className={`w-full aspect-square rounded-[2px] ${
                                            heatmapLevels[day.level] ?? heatmapLevels[0]
                                        } ${day.level === 4 ? "heatmap-glow-blue" : ""}`}
                                    />
                                ) : (
                                    <div key={`empty-${wi}-${di}`} className="w-full aspect-square" />
                                )
                            )
                        )}
                    </div>
                </div>
            </div>
            {hover && (
                <div
                    className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-white shadow-lg dark:bg-white dark:text-black"
                    style={{ left: hover.x, top: hover.y - 8 }}
                >
                    {hover.day.tokens > 0
                        ? `${formatTokens(hover.day.tokens)} tokens · ${hover.day.requests} req`
                        : "0 tokens"}{" "}
                    · {dateFormatter.format(new Date(hover.day.date + "T00:00:00"))}
                </div>
            )}
        </>
    );
}

export default function OpenCodeUsage() {
    const [payload, setPayload] = useState<OpenCodeUsagePayload | null>(null);
    const [year, setYear] = useState("");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        fetch("/api/opencode-usage")
            .then(async (res) => {
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
                return data as OpenCodeUsagePayload;
            })
            .then((data) => {
                if (!active) return;
                const currentYear = String(new Date().getFullYear());
                setPayload(data);
                setYear(
                    data.years.includes(currentYear)
                        ? currentYear
                        : (data.years[0] ?? currentYear)
                );
            })
            .catch((err) => {
                if (!active) return;
                setError(err instanceof Error ? err.message : "Failed to load OpenCode usage");
            });

        return () => {
            active = false;
        };
    }, []);

    const years = payload?.years ?? [];
    const activeYear = year || String(new Date().getFullYear());
    const yearDays = payload ? buildYearHeatmapDays(activeYear, payload.days) : [];
    const yearTokens = yearDays.reduce((acc, day) => acc + day.tokens, 0);
    const favoriteModel = payload?.favoritesByYear?.[activeYear];

    return (
        <div className="flex flex-col gap-3 w-full">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-sm text-gray-700 dark:text-gray-300">
                    {error ? (
                        <span className="text-red-500 dark:text-red-400">{error}</span>
                    ) : payload && year ? (
                        <span>
                            {formatTokens(yearTokens)} OpenCode tokens in {year}
                        </span>
                    ) : (
                        <span className="animate-pulse">Loading OpenCode tokens...</span>
                    )}
                </span>
                {years.length > 0 && (
                    <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        aria-label="Select OpenCode year"
                        className="ml-auto rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-xs text-gray-600 dark:text-gray-400"
                    >
                        {years.map((y) => (
                            <option key={y} value={y}>
                                {y}
                            </option>
                        ))}
                    </select>
                )}
            </div>

            <div className="w-full bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                {yearDays.length > 0 ? (
                    <>
                        <OpenCodeHeatmap days={yearDays} />
                        {favoriteModel && (
                            <div className="mt-3 pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
                                <span className="flex items-center gap-1.5">
                                    <span>Favorite model:</span>
                                    <span className="font-mono text-gray-700 dark:text-gray-200">
                                        {favoriteModel.model}
                                    </span>
                                </span>
                                <span className="tabular-nums">
                                    {formatTokens(favoriteModel.tokens)} tokens ·{" "}
                                    {favoriteModel.requests.toLocaleString("en-US")} req
                                </span>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="h-[88px] flex items-center justify-center text-xs text-gray-500 dark:text-gray-400">
                        {error ? error : "Loading OpenCode heatmap..."}
                    </div>
                )}
            </div>
        </div>
    );
}
