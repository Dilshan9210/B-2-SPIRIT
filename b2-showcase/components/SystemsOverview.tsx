"use client";

import { motion } from "framer-motion";
import { b2Data } from "@/data/b2Data";
import { useEffect, useState } from "react";

export default function SystemsOverview() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <section className="py-32 bg-radar-gray relative overflow-hidden border-t border-titanium-gray">
            {/* Schematic Background Lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-titanium-gray)" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-16">

                {/* Left Side text */}
                <div className="flex-1 space-y-8">
                    <div>
                        <div className="font-orbitron tracking-widest text-warning-amber text-xs md:text-sm mb-2 uppercase">
                            Core Architecture
                        </div>
                        <h2 className="font-orbitron tracking-wider text-3xl md:text-5xl text-signal-white">
                            Systems Integration
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {b2Data.design.features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="flex items-start gap-4 border-l-2 border-titanium-gray pl-4 hover:border-warning-amber transition-colors duration-300"
                            >
                                <div className="font-orbitron text-titanium-gray text-xs mt-1">
                                    {(idx + 1).toString().padStart(2, '0')}
                                </div>
                                <div className="font-rajdhani text-lg md:text-xl text-signal-white/80">
                                    {feature}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right Side Wireframe graphic (abstract representation) */}
                <div className="flex-1 relative aspect-square max-w-md mx-auto w-full">
                    <div className="absolute inset-0 border border-titanium-gray rounded-full flex items-center justify-center animate-[spin_60s_linear_infinite]">
                        <div className="w-[80%] h-[80%] border border-dashed border-titanium-gray rounded-full" />
                        <div className="absolute w-[60%] h-[60%] border border-warning-amber/30 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="font-orbitron tracking-widest text-titanium-gray text-center text-xs">
                            M B <br /> [RESTRICTED]
                        </div>
                    </div>

                    {/* Decorative nodes */}
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-engine-glow rounded-full animate-pulse" />
                    <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-warning-amber rounded-full animate-pulse delay-75" />
                    <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-signal-white rounded-full animate-pulse delay-150" />
                </div>

            </div>
        </section>
    );
}
