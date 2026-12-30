"use client";

import { usePathname } from "next/navigation";
import FooterBanner from "./FooterBanner";

export default function RouteFooterBanner() {
    const pathname = usePathname();
    return pathname === "/" ? <FooterBanner /> : null;
}
