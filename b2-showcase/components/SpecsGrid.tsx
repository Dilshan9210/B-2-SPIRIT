import { b2Data } from "@/data/b2Data";

export default function SpecsGrid() {
    return (
        <section className="py-24 bg-stealth-black relative border-t border-titanium-gray">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(43,49,56,0.1)_0,transparent_100%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="font-orbitron text-3xl md:text-5xl text-signal-white tracking-widest mb-4 uppercase">
                        Technical Specifications
                    </h2>
                    <div className="w-16 md:w-24 h-1 bg-warning-amber mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {b2Data.specsGrid.map((spec, index) => (
                        <div
                            key={index}
                            className="bg-radar-gray border border-titanium-gray p-6 md:p-8 hover:border-warning-amber transition-colors duration-300 group relative overflow-hidden"
                        >
                            {/* Scanline effect on hover */}
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-signal-white/5 to-transparent -translate-y-full group-hover:animate-[scan_2s_ease-in-out_infinite] opacity-0 group-hover:opacity-100 pointer-events-none" />

                            <div className="font-orbitron text-titanium-gray text-sm tracking-widest mb-2 uppercase group-hover:text-warning-amber transition-colors">
                                {spec.label}
                            </div>
                            <div className="font-rajdhani text-2xl text-signal-white tracking-wider">
                                {spec.value}
                            </div>

                            {/* Corner Accents */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-titanium-gray group-hover:border-warning-amber" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-titanium-gray group-hover:border-warning-amber" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
