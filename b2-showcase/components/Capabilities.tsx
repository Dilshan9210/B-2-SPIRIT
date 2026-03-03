"use client";

import { motion } from "framer-motion";
import { b2Data } from "@/data/b2Data";

export default function Capabilities() {
    return (
        <section className="py-32 bg-stealth-black relative border-t border-titanium-gray">
            <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">

                <div className="mb-12 md:mb-20">
                    <h2 className="font-orbitron text-3xl md:text-5xl text-signal-white tracking-widest mb-4 uppercase">
                        Mission Profile
                    </h2>
                    <p className="font-rajdhani text-lg md:text-xl text-warning-amber tracking-widest uppercase max-w-2xl">
                        Strategic advantage through advanced engineering
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {b2Data.capabilities.map((cap, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: idx * 0.15 }}
                            className="group relative"
                        >
                            <div className="absolute left-0 top-0 w-px h-full bg-titanium-gray group-hover:bg-engine-glow transition-colors duration-500" />
                            <div className="pl-8 py-4">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-8 h-px bg-titanium-gray group-hover:bg-engine-glow transition-colors duration-500" />
                                    <h3 className="font-orbitron text-2xl text-signal-white tracking-wider group-hover:text-engine-glow transition-colors duration-300">
                                        {cap.title}
                                    </h3>
                                </div>
                                <p className="font-rajdhani text-lg text-signal-white/70 leading-relaxed max-w-md">
                                    {cap.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>

            {/* Decorative large bottom border */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-titanium-gray to-transparent opacity-50" />
        </section>
    );
}
