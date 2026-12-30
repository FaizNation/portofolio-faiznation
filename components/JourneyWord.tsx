"use client";

import { useState } from "react";

const letters = ["J", "O", "U", "R", "N", "E", "Y"];

// File O kelompok 3 & 4 dinamai 0-3.svg dan 0-4.svg.
function letterSrc(letter: string, group: number) {
    const prefix = letter === "O" && group >= 3 ? "0" : letter;
    return `/img/alfabet/${prefix}-${group}.svg`;
}

export default function JourneyWord() {
    const [group, setGroup] = useState(1);

    return (
        <span
            role="img"
            aria-label="journey"
            onPointerEnter={() => setGroup((current) => (current % 4) + 1)}
            className="inline-flex cursor-default select-none items-center align-[-0.18em]"
        >
            {letters.map((letter) => (
                <img
                    key={letter}
                    src={letterSrc(letter, group)}
                    alt=""
                    width={100}
                    height={100}
                    draggable={false}
                    // Atur kerapatan antar huruf di sini: -ml-[0.08em] dan ukuran h/w.
                    className="-ml-[0.08em] h-[1.05em] w-[1.05em] first:ml-0"
                />
            ))}
        </span>
    );
}
