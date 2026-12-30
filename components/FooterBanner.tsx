"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import bannerDataRaw from "@/data/footer-banner.json";

type BannerItem = {
    slot: string;
    src: string;
};

type SlotLayout = {
    x: number;
    y: number;
    w: number;
    h: number;
    rotate: number;
};

const items = bannerDataRaw as BannerItem[];

// Posisi desktop dalam persen, diambil dari rect di Frame 134.svg (kanvas 1275 x 705).
// x/y adalah titik tengah supaya rotasi dan scale tetap di tengah kartu.
const desktopLayout: Record<string, SlotLayout> = {
    "01": { x: 55.373, y: 35.319, w: 17.098, h: 55.035, rotate: 0 },
    "02": { x: 18.971, y: 44.226, w: 13.788, h: 52.902, rotate: -18.6372 },
    "03": { x: 69.609, y: 66.205, w: 17.215, h: 22.885, rotate: -11.3863 },
    "04": { x: 37.23, y: 35.606, w: 12.941, h: 41.56, rotate: -10.4409 },
    "05": { x: 37.255, y: 13.05, w: 5.49, h: 9.929, rotate: -13.0732 },
    "06": { x: 15.255, y: 76.809, w: 7.451, h: 13.475, rotate: 0 },
    "07": { x: 44.876, y: 67.4, w: 5.882, h: 10.638, rotate: -22.9938 },
    "08": { x: 43.667, y: 82.429, w: 8.157, h: 19.716, rotate: 9.49338 },
    "09": { x: 31.529, y: 42.27, w: 6.588, h: 11.915, rotate: 10.7783 },
    "10": { x: 72.811, y: 34.47, w: 16.359, h: 48.669, rotate: 9.18901 },
    "11": { x: 82.021, y: 79.541, w: 12, h: 21.702, rotate: -11.068 },
    "12": { x: 17.49, y: 15.248, w: 9.725, h: 12.908, rotate: 0 },
    "13": { x: 55.237, y: 69.605, w: 10.667, h: 8.936, rotate: -12.7363 },
    "14": { x: 63.922, y: 79.149, w: 10.196, h: 18.44, rotate: 0 },
    "15": { x: 31.497, y: 66.924, w: 20.724, h: 21.082, rotate: 5.35562 },
    "16": { x: 84.103, y: 57.774, w: 9.333, h: 16.879, rotate: 21.7399 },
    "17": { x: 44.235, y: 48.298, w: 11.608, h: 25.39, rotate: 0 },
};

// Posisi mobile dalam persen, diambil dari rect di Frame 136.svg (kanvas 390 x 652).
const mobileLayout: Record<string, SlotLayout> = {
    "01": { x: 50.376, y: 43.209, w: 30.814, h: 32.767, rotate: -7.79093 },
    "02": { x: 20.259, y: 69.822, w: 24.926, h: 31.631, rotate: -18.6372 },
    "03": { x: 77.336, y: 68.658, w: 39.466, h: 17.352, rotate: -11.3863 },
    "04": { x: 29.49, y: 20.727, w: 23.937, h: 25.443, rotate: 27.8412 },
    "05": { x: 51.546, y: 8.215, w: 9.413, h: 5.63, rotate: -13.0732 },
    "06": { x: 12.051, y: 87.27, w: 16.41, h: 9.816, rotate: 0 },
    "07": { x: 49.971, y: 81.271, w: 16.383, h: 9.8, rotate: -22.9938 },
    "08": { x: 75.083, y: 85.423, w: 15.231, h: 12.147, rotate: 9.49338 },
    "09": { x: 12.593, y: 43.882, w: 21.538, h: 12.883, rotate: 10.7783 },
    "10": { x: 73.378, y: 31.924, w: 27.074, h: 26.641, rotate: -25.6379 },
    "11": { x: 84.253, y: 54.998, w: 24.294, h: 14.532, rotate: -11.068 },
    "12": { x: 20.128, y: 9.816, w: 22.308, h: 9.816, rotate: 0 },
    "13": { x: 39.3, y: 89.374, w: 34.872, h: 9.663, rotate: -12.7363 },
    "14": { x: 89.231, y: 73.16, w: 18.462, h: 11.043, rotate: 0 },
    "15": { x: 41.17, y: 69.359, w: 39.417, h: 13.263, rotate: 5.35562 },
    "16": { x: 78.538, y: 15.537, w: 17.781, h: 10.636, rotate: -29.7087 },
    "17": { x: 31.282, y: 54.755, w: 18.974, h: 13.804, rotate: 0 },
};

const videoPattern = /\.(mp4|webm|mov|m4v)(?:[?#]|$)/i;

function BannerMedia({
    item,
    failed,
    markFailed,
}: {
    item: BannerItem;
    failed: Record<string, boolean>;
    markFailed: (slot: string) => void;
}) {
    const showMedia = Boolean(item.src) && !failed[item.slot];
    const isVideo = videoPattern.test(item.src);

    return (
        <div className="relative h-full w-full overflow-hidden">
            {showMedia ? (
                isVideo ? (
                    <video
                        src={item.src}
                        data-slot={item.slot}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onError={() => markFailed(item.slot)}
                        className="h-full w-full object-cover pointer-events-none"
                    />
                ) : (
                    <img
                        src={item.src}
                        data-slot={item.slot}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        onError={() => markFailed(item.slot)}
                        className="h-full w-full object-cover pointer-events-none"
                    />
                )
            ) : (
                <div
                    aria-hidden="true"
                    className="flex h-full w-full items-center justify-center bg-zinc-200 dark:bg-zinc-900 font-mono text-[10px] text-zinc-400 dark:text-zinc-600"
                >
                    {item.slot}
                </div>
            )}
        </div>
    );
}

export default function FooterBanner() {
    const containerRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const [failed, setFailed] = useState<Record<string, boolean>>({});
    const [zIndex, setZIndex] = useState<Record<string, number>>(() =>
        Object.fromEntries(items.map((item, index) => [item.slot, index + 1]))
    );
    const [hovered, setHovered] = useState<string | null>(null);

    const markFailed = useCallback((slot: string) => {
        setFailed((prev) => (prev[slot] ? prev : { ...prev, [slot]: true }));
    }, []);

    const bringToFront = (slot: string) => {
        setZIndex((prev) => {
            const top = Math.max(...Object.values(prev));
            if (prev[slot] === top) return prev;
            return { ...prev, [slot]: top + 1 };
        });
    };

    // Error 404 bisa terjadi sebelum React hydrate, jadi onError saja tidak cukup.
    useEffect(() => {
        const root = containerRef.current;
        if (!root) return;

        const checkBrokenMedia = () => {
            root.querySelectorAll<HTMLElement>("[data-slot]").forEach((el) => {
                const slot = el.dataset.slot;
                if (!slot) return;
                const broken =
                    (el instanceof HTMLImageElement && el.complete && el.naturalWidth === 0) ||
                    (el instanceof HTMLVideoElement &&
                        (el.error !== null || el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE));
                if (broken) markFailed(slot);
            });
        };

        checkBrokenMedia();
        const timer = window.setTimeout(checkBrokenMedia, 1000);
        return () => window.clearTimeout(timer);
    }, [markFailed]);

    const maxZ = Math.max(...Object.values(zIndex));

    return (
        <>
            {/* Mobile: layout statis dari Frame 136.svg, tanpa drag. */}
            <div className="w-full overflow-hidden bg-zinc-50 dark:bg-black md:hidden">
                <div
                    role="region"
                    aria-label="Media collage."
                    className="relative mx-auto aspect-[390/652] w-full select-none"
                >
                    {items.map((item) => {
                        const slot = mobileLayout[item.slot];
                        if (!slot) return null;

                        return (
                            <div
                                key={item.slot}
                                style={{
                                    left: `${slot.x}%`,
                                    top: `${slot.y}%`,
                                    width: `${slot.w}%`,
                                    height: `${slot.h}%`,
                                    rotate: `${slot.rotate}deg`,
                                    translate: "-50% -50%",
                                    zIndex: zIndex[item.slot],
                                }}
                                className="banner-card absolute"
                            >
                                <BannerMedia item={item} failed={failed} markFailed={markFailed} />
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="hidden w-full aspect-[5/2] overflow-hidden bg-zinc-50 dark:bg-black md:block">
                <div
                    ref={containerRef}
                    role="region"
                    aria-label="Media collage. Drag items to rearrange."
                    className="relative mx-auto h-full aspect-[1275/705] select-none"
                >
                    {items.map((item) => {
                        const slot = desktopLayout[item.slot];
                        if (!slot) return null;

                        return (
                            <motion.div
                                key={item.slot}
                                drag
                                dragConstraints={containerRef}
                                dragElastic={0.06}
                                dragMomentum={false}
                                whileHover={reduceMotion ? undefined : { scale: 1.045 }}
                                whileDrag={reduceMotion ? undefined : { scale: 1.07 }}
                                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                                onPointerDown={() => bringToFront(item.slot)}
                                onHoverStart={() => setHovered(item.slot)}
                                onHoverEnd={() => setHovered((current) => (current === item.slot ? null : current))}
                                style={{
                                    left: `${slot.x}%`,
                                    top: `${slot.y}%`,
                                    width: `${slot.w}%`,
                                    height: `${slot.h}%`,
                                    rotate: slot.rotate,
                                    translate: "-50% -50%",
                                    zIndex: hovered === item.slot ? maxZ + 1 : zIndex[item.slot],
                                }}
                                className="banner-card absolute cursor-grab touch-none active:cursor-grabbing"
                            >
                                <BannerMedia item={item} failed={failed} markFailed={markFailed} />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
