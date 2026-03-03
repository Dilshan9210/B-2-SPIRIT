"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
    const { scrollY } = useScroll();

    // Transition background and blur after scrolling down 50px
    const backgroundColor = useTransform(
        scrollY,
        [0, 50],
        ["rgba(10, 13, 16, 0)", "rgba(10, 13, 16, 0.8)"]
    );

    const backdropFilter = useTransform(
        scrollY,
        [0, 50],
        ["blur(0px)", "blur(12px)"]
    );

    const borderBottom = useTransform(
        scrollY,
        [0, 50],
        ["1px solid rgba(43, 49, 56, 0)", "1px solid rgba(43, 49, 56, 1)"]
    );

    return (
        <motion.nav
            style={{
                backgroundColor,
                backdropFilter,
                borderBottom,
            }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 md:py-6"
        >
            <div className="font-orbitron text-xl md:text-2xl tracking-[0.1em] md:tracking-widest text-signal-white">
                B-2 SPIRIT
            </div>
            <div>
                <button className="px-4 py-2 md:px-6 md:py-2 border border-titanium-gray text-signal-white text-xs md:text-sm font-orbitron tracking-wider hover:bg-signal-white hover:text-stealth-black transition-colors duration-300">
                    EXPLORE
                </button>
            </div>
        </motion.nav>
    );
}
