"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { b2Data } from "@/data/b2Data";

interface B2ExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function B2Experience({ scrollYProgress }: B2ExperienceProps) {
    // Phase 1: Hero (0% - 33%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.33], [0, -50]);

    // Phase 2: Design & Stealth (33% - 66%)
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.55, 0.66], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4, 0.66], [50, 0, -50]);

    // Phase 3: Engines & Internal Payload (66% - 100%)
    const systemsOpacity = useTransform(scrollYProgress, [0.63, 0.75, 1], [0, 1, 1]);
    const systemsY = useTransform(scrollYProgress, [0.63, 0.75, 1], [50, 0, 0]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none">

            {/* HUD Accents */}
            <div className="absolute inset-x-4 md:inset-x-8 top-20 md:top-24 bottom-4 md:bottom-8 border border-titanium-gray/30" />
            <div className="absolute top-20 md:top-24 left-4 md:left-8 w-4 h-4 border-l-2 border-t-2 border-warning-amber/50" />
            <div className="absolute top-20 md:top-24 right-4 md:right-8 w-4 h-4 border-r-2 border-t-2 border-warning-amber/50" />
            <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 w-4 h-4 border-l-2 border-b-2 border-warning-amber/50" />
            <div className="absolute bottom-4 md:bottom-8 right-4 md:right-8 w-4 h-4 border-r-2 border-b-2 border-warning-amber/50" />

            {/* Crosshairs & Reticles */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] border border-titanium-gray/10 rounded-full flex items-center justify-center">
                <div className="w-[150px] h-[150px] md:w-[400px] md:h-[400px] border border-titanium-gray/10 rounded-full" />
                <div className="absolute w-[400px] md:w-[800px] h-[1px] bg-titanium-gray/10" />
                <div className="absolute h-[400px] md:h-[800px] w-[1px] bg-titanium-gray/10" />
            </div>

            {/* PHASE 1: HERO */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute inset-0 flex flex-col items-center justify-end pb-24 md:pb-32 px-4 text-center"
            >
                <h1 className="font-orbitron text-5xl md:text-9xl tracking-[0.1em] md:tracking-[0.2em] font-bold text-signal-white text-center drop-shadow-2xl">
                    {b2Data.hero.title}
                </h1>
                <p className="font-rajdhani text-lg md:text-2xl text-warning-amber tracking-widest uppercase mt-4">
                    {b2Data.hero.subtitle}
                </p>

                <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-8 md:mt-12 text-xs md:text-sm font-rajdhani tracking-widest text-signal-white/70 uppercase">
                    <div className="flex flex-col items-center">
                        <span className="text-titanium-gray mb-1">CONTRACTOR</span>
                        <span>{b2Data.hero.manufacturer}</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-titanium-gray mb-1">CREW</span>
                        <span>{b2Data.hero.crew}</span>
                    </div>
                    <div className="flex flex-col items-center w-full sm:w-auto mt-2 sm:mt-0">
                        <span className="text-titanium-gray mb-1">RANGE</span>
                        <span>{b2Data.hero.range}</span>
                    </div>
                </div>

                <div className="mt-16 animate-bounce">
                    <div className="text-xs font-orbitron text-titanium-gray tracking-widest mb-2 text-center">
                        SCROLL TO DECLASSIFY
                    </div>
                    <div className="mx-auto w-[1px] h-12 bg-gradient-to-b from-warning-amber to-transparent" />
                </div>
            </motion.div>

            {/* PHASE 2: DESIGN & STEALTH */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute inset-0 flex items-center"
            >
                <div className="w-full max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center z-20">
                    <div className="max-w-[17rem] sm:max-w-md backdrop-blur-sm bg-stealth-black/40 p-5 md:p-8 border-l border-warning-amber">
                        <h2 className="font-orbitron text-2xl md:text-4xl tracking-wider text-signal-white mb-2">
                            {b2Data.design.title}
                        </h2>
                        <div className="font-rajdhani text-warning-amber text-sm md:text-lg tracking-widest uppercase mb-4 md:mb-8">
                            {b2Data.design.subtitle}
                        </div>
                        <ul className="space-y-3 md:space-y-4">
                            {b2Data.design.features.map((feature, i) => (
                                <li key={i} className="flex items-start text-signal-white/80 font-rajdhani text-sm md:text-lg">
                                    <span className="text-warning-amber mr-2 md:mr-3 mt-1 text-xs">■</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="hidden md:flex flex-col items-end gap-6 backdrop-blur-sm bg-stealth-black/40 p-8 border-r border-titanium-gray text-right">
                        {Object.entries(b2Data.design.specs).map(([key, value]) => (
                            <div key={key}>
                                <div className="text-titanium-gray font-orbitron text-xs tracking-widest mb-1 uppercase">
                                    {key}
                                </div>
                                <div className="text-signal-white font-rajdhani text-xl tracking-wider uppercase">
                                    {value}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* PHASE 3: ENGINES & PAYLOAD */}
            <motion.div
                style={{ opacity: systemsOpacity, y: systemsY }}
                className="absolute inset-0 flex items-center"
            >
                <div className="w-full max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center z-20">
                    <div className="hidden md:flex flex-col items-start gap-6 backdrop-blur-sm bg-stealth-black/40 p-8 border-l border-titanium-gray">
                        {Object.entries(b2Data.systems.specs).map(([key, value]) => (
                            <div key={key}>
                                <div className="text-titanium-gray font-orbitron text-xs tracking-widest mb-1 uppercase">
                                    {key}
                                </div>
                                <div className="text-signal-white font-rajdhani text-lg md:text-xl tracking-wider uppercase">
                                    {value}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-[17rem] sm:max-w-md backdrop-blur-sm bg-stealth-black/40 p-5 md:p-8 border-r border-engine-glow text-right ml-auto">
                        <h2 className="font-orbitron text-2xl md:text-4xl tracking-wider text-signal-white mb-2">
                            {b2Data.systems.title}
                        </h2>
                        <div className="font-rajdhani text-engine-glow text-sm md:text-lg tracking-widest uppercase mb-4 md:mb-8">
                            {b2Data.systems.subtitle}
                        </div>
                        <ul className="space-y-3 md:space-y-4">
                            {b2Data.systems.description.map((desc, i) => (
                                <li key={i} className="flex items-start justify-end text-signal-white/80 font-rajdhani text-sm md:text-lg text-right">
                                    {desc}
                                    <span className="text-engine-glow ml-2 md:ml-3 mt-1 text-xs">■</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
