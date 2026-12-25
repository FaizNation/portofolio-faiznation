"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Database, Code, Sparkles, type LucideIcon } from "lucide-react";
import {
    siOpenjdk,
    siJavascript,
    siPython,
    siDart,
    siPhp,
    siNextdotjs,
    siTailwindcss,
    siNodedotjs,
    siFlutter,
    siLaravel,
    siGit,
    siFigma,
    siPostman,
    siVercel,
    siAndroidstudio,
} from "simple-icons";

import skillsDataRaw from "@/data/skills.json";
import { ImagesBadge } from "@/components/ui/images-badge";

type Category = "Languages" | "Frameworks" | "Tools";

const categories: Category[] = ["Languages", "Frameworks", "Tools"];

const skills: Record<string, string[]> = skillsDataRaw;

const projectImages = [
    "/img/project/mindbalance/1.webp",
    "/img/project/unified/1.webp",
    "/img/project/kos-finder/kos-finder-priview-1.webp",
];

const achievementImages = [
    "/img/badges/achievement-1.jpg",
    "/img/badges/achievement-2.jpg",
    "/img/badges/achievement-3.jpg",
];

const brandIcons: Record<string, { path: string; hex: string }> = {
    Java: siOpenjdk,
    JavaScript: siJavascript,
    Python: siPython,
    Dart: siDart,
    PHP: siPhp,
    "Next.js": siNextdotjs,
    "Tailwind CSS": siTailwindcss,
    "Node.js": siNodedotjs,
    Flutter: siFlutter,
    Laravel: siLaravel,
    Git: siGit,
    Figma: siFigma,
    Postman: siPostman,
    Vercel: siVercel,
    "Android Studio": siAndroidstudio,
};

// Ikon yang tidak tersedia di simple-icons memakai ikon lucide.
const fallbackIcons: Record<string, { Icon: LucideIcon; color: string }> = {
    SQL: { Icon: Database, color: "#4479A1" },
    "VS Code": { Icon: Code, color: "#007ACC" },
    Antigravity: { Icon: Sparkles, color: "#4285F4" },
};

function SkillIcon({ name }: { name: string }) {
    const brand = brandIcons[name];
    if (brand) {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 shrink-0" fill={`#${brand.hex}`}>
                <path d={brand.path} />
            </svg>
        );
    }
    const fallback = fallbackIcons[name];
    return fallback ? (
        <fallback.Icon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" style={{ color: fallback.color }} />
    ) : null;
}

interface ContributionDay {
    date: string;
    count: number;
    level: number;
}

const heatmapLevels = [
    "bg-zinc-100 dark:bg-zinc-800",
    "bg-[#9be9a8] dark:bg-[#0e4429]",
    "bg-[#40c463] dark:bg-[#006d32]",
    "bg-[#30a14e] dark:bg-[#26a641]",
    "bg-[#216e39] dark:bg-[#39d353]",
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

// Delay negatif bikin tiap dot mulai di fase berbeda, jadi tidak bersinar bersamaan.
function glowDelay(date: string) {
    let hash = 0;
    for (const ch of date) hash = (hash * 31 + ch.charCodeAt(0)) % 1400;
    return `-${hash}ms`;
}

function ContributionHeatmap({ days }: { days: ContributionDay[] }) {
    const [hover, setHover] = useState<{ day: ContributionDay; x: number; y: number } | null>(null);

    const weeks: (ContributionDay | null)[][] = [];
    let week: (ContributionDay | null)[] = new Array(new Date(days[0].date + "T00:00:00").getDay()).fill(null);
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
                                        aria-label={`${day.count} contributions on ${dateFormatter.format(new Date(day.date + "T00:00:00"))}`}
                                        onMouseEnter={(e) => setHover({ day, x: e.clientX, y: e.clientY })}
                                        style={day.count > 10 ? { animationDelay: glowDelay(day.date) } : undefined}
                                        className={`w-full aspect-square rounded-[2px] ${heatmapLevels[day.level] ?? heatmapLevels[0]} ${
                                            day.count > 10 ? "heatmap-glow" : ""
                                        }`}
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
                    {hover.day.count} contributions · {dateFormatter.format(new Date(hover.day.date + "T00:00:00"))}
                </div>
            )}
        </>
    );
}

export default function SkillsTabs() {
    const [contributionDays, setContributionDays] = useState<ContributionDay[] | null>(null);
    const [year, setYear] = useState("");
    const [slide, setSlide] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused) return;
        const timer = setInterval(() => {
            setSlide((s) => (s + 1) % categories.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [paused, slide]);

    useEffect(() => {
        const apiUrl = process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API;
        if (!apiUrl) return;

        fetch(apiUrl)
            .then((res) => res.json())
            .then((data) => {
                if (data.contributions?.length) {
                    const days = (data.contributions as ContributionDay[])
                        .slice()
                        .sort((a, b) => a.date.localeCompare(b.date));
                    const years = Array.from(new Set(days.map((day) => day.date.slice(0, 4)))).sort().reverse();
                    const currentYear = String(new Date().getFullYear());

                    setContributionDays(days);
                    setYear(years.includes(currentYear) ? currentYear : years[0]);
                }
            })
            .catch((err) => console.error("Failed to fetch contributions:", err));
    }, []);

    const years = contributionDays
        ? Array.from(new Set(contributionDays.map((day) => day.date.slice(0, 4)))).sort().reverse()
        : [];
    const yearDays = contributionDays?.filter((day) => day.date.startsWith(year)) ?? [];
    const yearCount = yearDays.reduce((acc, day) => acc + day.count, 0);

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-16">
                <div className="md:col-start-1 flex flex-col items-start gap-4">
                    <ImagesBadge text="Projects" images={projectImages} href="/projects" className="flex-col items-start" />
                    <ImagesBadge text="Achievements" images={achievementImages} href="/achievements" className="flex-col items-start" />
                </div>
                <div
                    className="md:col-start-2 flex flex-col"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    <div className="flex items-center justify-end gap-1.5 mb-3">
                        {categories.map((category, i) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setSlide(i)}
                                aria-label={`Show ${category}`}
                                aria-pressed={slide === i}
                                className={`h-1.5 rounded-full transition-all ${
                                    slide === i ? "w-4 bg-black dark:bg-white" : "w-1.5 bg-gray-300 dark:bg-gray-700"
                                }`}
                            />
                        ))}
                    </div>
                    <div className="grid">
                        {categories.map((category, i) => (
                            <motion.div
                                key={category}
                                aria-hidden={slide !== i}
                                initial={false}
                                animate={{ opacity: slide === i ? 1 : 0 }}
                                transition={{ duration: 0.3 }}
                                className={`col-start-1 row-start-1 flex flex-col gap-2 pr-1 ${
                                    slide === i ? "" : "pointer-events-none"
                                }`}
                            >
                                <h3 className="text-sm font-medium text-right text-gray-500 dark:text-gray-400">{category}</h3>
                                <div className="flex flex-wrap gap-x-4 gap-y-2 content-start">
                                    {skills[category]?.map((skill) => (
                                        <span
                                            key={skill}
                                            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300"
                                        >
                                            <SkillIcon name={skill} />
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Contributions</h3>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                        {contributionDays !== null && year ? (
                            <span>{yearCount} contributions in {year}</span>
                        ) : (
                            <span className="animate-pulse">Loading contributions...</span>
                        )}
                    </span>
                    {years.length > 0 && (
                        <select
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            aria-label="Select year"
                            className="ml-auto rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-xs text-gray-600 dark:text-gray-400"
                        >
                            {years.map((y) => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>
                    )}
                </div>
                <div className="w-full bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                    {contributionDays && yearDays.length > 0 ? (
                        <ContributionHeatmap days={yearDays} />
                    ) : (
                        <div className="flex justify-center overflow-x-auto">
                            <div className="min-w-[700px] md:min-w-full">
                                <img
                                    src={process.env.NEXT_PUBLIC_GITHUB_CHART_URL || "https://ghchart.rshah.org/216e39/FaizNation"}
                                    alt="GitHub Contributions"
                                    className="w-full h-auto dark:invert dark:hue-rotate-180"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
