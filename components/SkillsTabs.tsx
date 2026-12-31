"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import skillsDataRaw from "@/data/skills.json";
import { ImagesBadge } from "@/components/ui/images-badge";

type Category = "Languages" | "Frameworks" | "Tools";

const categories: Category[] = ["Languages", "Frameworks", "Tools"];

interface SkillEntry {
    name: string;
    file?: string;
    fileDark?: string;
}

const skills: Record<string, SkillEntry[]> = skillsDataRaw;

// Nama folder ikon di public/img/skills/{light,dark} untuk tiap kategori.
const categoryFolders: Record<Category, string> = {
    Languages: "language",
    Frameworks: "framework",
    Tools: "tools",
};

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

// Ikon inline untuk skill yang belum punya file SVG di public/img/skills.
const extraIcons: Record<
    string,
    { viewBox?: string; paths: Array<{ d: string; fill: string; fillRule?: "evenodd" }> }
> = {
    Antigravity: {
        paths: [
            {
                d: "M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1S6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506c5.192-3.517 4.857-9.714 9.715-9.714s4.522 6.197 9.714 9.715",
                fill: "#4285F4",
                fillRule: "evenodd",
            },
        ],
    },
    "Android Studio": {
        paths: [
            {
                d: "M19.2693 10.3368c-.3321 0-.6026.2705-.6026.6031v9.8324h-1.7379l-3.3355-6.9396c.476-.5387.6797-1.286.5243-2.0009a2.2862 2.2862 0 0 0-1.2893-1.6248v-.8124c.0121-.2871-.1426-.5787-.4043-.7407-.1391-.0825-.2884-.1234-.4402-.1234a.8478.8478 0 0 0-.4318.1182c-.2701.1671-.4248.4587-.4123.7662l-.0003.721c-1.0149.3668-1.6619 1.4153-1.4867 2.5197a2.282 2.282 0 0 0 .5916 1.2103l-3.2096 6.9064H4.0928c-1.0949-.007-1.9797-.8948-1.9832-1.9896V5.016c-.0055 1.1024.8836 2.0006 1.9859 2.0062a2.024 2.024 0 0 0 .1326-.0037h14.7453s2.5343-.2189 2.8619 1.5392c-.2491.0287-.4449.2321-.4449.4889 0 .7115-.5791 1.2901-1.3028 1.2901h-.8183zM17.222 22.5366c.2347.4837.0329 1.066-.4507 1.3007-.1296.0629-.2666.0895-.4018.0927a.9738.9738 0 0 1-.3194-.0455c-.024-.0078-.046-.0209-.0694-.0305a.9701.9701 0 0 1-.2277-.1321c-.0247-.0192-.0495-.038-.0724-.0598-.0825-.0783-.1574-.1672-.21-.2757l-1.2554-2.6143-1.5585-3.2452a.7725.7725 0 0 0-.6995-.4443h-.0024a.792.792 0 0 0-.7083.4443l-1.5109 3.2452-1.2321 2.6464a.9722.9722 0 0 1-.7985.5795c-.0626.0053-.1238-.0024-.185-.0087-.0344-.0036-.069-.0053-.1025-.0124-.0489-.0103-.0954-.0278-.142-.0452-.0301-.0113-.0613-.0197-.0901-.0339-.0496-.0244-.0948-.0565-.1397-.0889-.0217-.0156-.0457-.0275-.0662-.045a.9862.9862 0 0 1-.1695-.1844.9788.9788 0 0 1-.0708-.9852l.8469-1.8223 3.2676-7.0314a1.7964 1.7964 0 0 1-.7072-1.1637c-.1555-.9799.5129-1.9003 1.4928-2.0559V9.3946a.3542.3542 0 0 1 .1674-.3155.3468.3468 0 0 1 .3541 0 .354.354 0 0 1 .1674.3155v1.159l.0129.0064a1.8028 1.8028 0 0 1 1.2878 1.378 1.7835 1.7835 0 0 1-.6439 1.7836l3.3889 7.0507.8481 1.7643zM12.9841 12.306c.0042-.6081-.4854-1.1044-1.0935-1.1085a1.1204 1.1204 0 0 0-.7856.3219 1.101 1.101 0 0 0-.323.7716c-.0042.6081.4854 1.1044 1.0935 1.1085h.0077c.6046 0 1.0967-.488 1.1009-1.0935zm-1.027 5.2768c-.1119.0005-.2121.0632-.2571.1553l-1.4127 3.0342h3.3733l-1.4564-3.0328a.274.274 0 0 0-.2471-.1567zm8.1432-6.7459l-.0129-.0001h-.8177a.103.103 0 0 0-.103.103v12.9103a.103.103 0 0 0 .0966.103h.8435c.9861-.0035 1.7836-.804 1.7836-1.79V9.0468c0 .9887-.8014 1.7901-1.7901 1.7901zM2.6098 5.0161v.019c.0039.816.6719 1.483 1.4874 1.4869a12.061 12.061 0 0 1 .1309-.0034h1.1286c.1972-1.315.7607-2.525 1.638-3.4859H4.0993c-.9266.0031-1.6971.6401-1.9191 1.4975.2417.0355.4296.235.4296.4859zm6.3381-2.8977L7.9112.3284a.219.219 0 0 1 0-.2189A.2384.2384 0 0 1 8.098 0a.219.219 0 0 1 .1867.1094l1.0496 1.8158a6.4907 6.4907 0 0 1 5.3186 0L15.696.1094a.2189.2189 0 0 1 .3734.2189l-1.0302 1.79c1.6671.9125 2.7974 2.5439 3.0975 4.4018l-12.286-.0014c.3004-1.8572 1.4305-3.488 3.0972-4.4003zm5.3774 2.6202a.515.515 0 0 0 .5271.5028.515.515 0 0 0 .5151-.5151.5213.5213 0 0 0-.8885-.367.5151.5151 0 0 0-.1537.3793zm-5.7178-.0067a.5151.5151 0 0 0 .5207.5095.5086.5086 0 0 0 .367-.1481.5215.5215 0 1 0-.734-.7341.515.515 0 0 0-.1537.3727z",
                fill: "#3DDC84",
            },
        ],
    },
};

function SkillIcon({ skill, folder }: { skill: SkillEntry; folder: string }) {
    if (skill.file) {
        return (
            <span className="inline-flex h-3.5 w-3.5 shrink-0">
                <img
                    src={`/img/skills/light/${folder}/${skill.file}`}
                    alt=""
                    className={`h-full w-full ${skill.fileDark ? "dark:hidden" : ""}`}
                />
                {skill.fileDark && (
                    <img
                        src={`/img/skills/dark/${folder}/${skill.fileDark}`}
                        alt=""
                        className="hidden h-full w-full dark:block"
                    />
                )}
            </span>
        );
    }
    const icon = extraIcons[skill.name];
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
                                            key={skill.name}
                                            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300"
                                        >
                                            <SkillIcon skill={skill} folder={categoryFolders[category]} />
                                            {skill.name}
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
