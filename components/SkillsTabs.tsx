"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    siJavascript,
    siPython,
    siMysql,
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
    JavaScript: siJavascript,
    Python: siPython,
    SQL: siMysql,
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

// Ikon SVG untuk skill yang tidak tersedia (atau kurang pas) di simple-icons.
const extraIcons: Record<
    string,
    { viewBox?: string; paths: Array<{ d: string; fill: string; fillRule?: "evenodd" }> }
> = {
    Java: {
        viewBox: "0 0 128 128",
        paths: [
            {
                d: "M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092c0 0 2.871 1.795 6.873 3.351c-24.439 10.47-55.308-.607-36.115-5.969m-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6c0 0 1.993 2.025 5.132 3.131c-29.542 8.64-62.446.68-41.309-6.336",
                fill: "#0074bd",
            },
            {
                d: "M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58c0 .001-42.731 10.67-22.324 34.187",
                fill: "#ea2d2e",
            },
            {
                d: "M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171c-4.451-1.938 3.899-4.625 6.526-5.192c2.739-.593 4.303-.485 4.303-.485c-4.953-3.487-32.013 6.85-13.743 9.815c49.821 8.076 90.817-3.637 77.896-9.468M49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326c9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958c10.832-5.239 19.644-4.643 19.644-4.643m40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285c-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725c0-.002.359-.327.468-.617",
                fill: "#0074bd",
            },
            {
                d: "M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559c-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587",
                fill: "#ea2d2e",
            },
            {
                d: "M52.214 126.021c22.476 1.437 57-.8 57.817-11.436c0 0-1.571 4.032-18.577 7.231c-19.186 3.612-42.854 3.191-56.887.874c0 .001 2.875 2.381 17.647 3.331",
                fill: "#0074bd",
            },
        ],
    },
    "VS Code": {
        paths: [
            {
                d: "M23.15 2.587L18.21.21a1.49 1.49 0 0 0-1.705.29l-9.46 8.63l-4.12-3.128a1 1 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12L.326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a1 1 0 0 0 1.276.057l4.12-3.128l9.46 8.63a1.49 1.49 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352m-5.146 14.861L10.826 12l7.178-5.448z",
                fill: "#007ACC",
            },
        ],
    },
    Antigravity: {
        paths: [
            {
                d: "M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1S6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506c5.192-3.517 4.857-9.714 9.715-9.714s4.522 6.197 9.714 9.715",
                fill: "#4285F4",
                fillRule: "evenodd",
            },
        ],
    },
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
    const icon = extraIcons[name];
    return icon ? (
        <svg viewBox={icon.viewBox ?? "0 0 24 24"} aria-hidden="true" className="w-3.5 h-3.5 shrink-0">
            {icon.paths.map((p, i) => (
                <path key={i} fill={p.fill} fillRule={p.fillRule} d={p.d} />
            ))}
        </svg>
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
            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-16">
                <div className="md:col-start-1 flex flex-row md:flex-col items-start gap-6 md:gap-4">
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
