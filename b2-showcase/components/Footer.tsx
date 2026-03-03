import { b2Data } from "@/data/b2Data";

export default function Footer() {
    return (
        <footer className="bg-stealth-black py-16 border-t border-radar-gray">
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">

                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h2 className="font-orbitron text-xl md:text-2xl tracking-[0.2em] md:tracking-[0.3em] text-signal-white mb-2">
                            {b2Data.hero.title}
                        </h2>
                        <p className="font-rajdhani text-titanium-gray text-xs md:text-sm tracking-widest uppercase">
                            Stealth. Range. Precision.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-xs md:text-sm font-rajdhani tracking-widest text-titanium-gray uppercase">
                        <a href="#" className="hover:text-warning-amber transition-colors">Specifications</a>
                        <a href="#" className="hover:text-warning-amber transition-colors">Architecture</a>
                        <a href="#" className="hover:text-warning-amber transition-colors">Missions</a>
                        <a href="#" className="hover:text-warning-amber transition-colors">Contact</a>
                    </div>

                </div>

                <div className="mt-12 md:mt-16 pt-8 border-t border-titanium-gray/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-rajdhani tracking-widest text-titanium-gray/50 uppercase text-center md:text-left">
                    <div>
                        &copy; {new Date().getFullYear()} Defense Tech Showcase Showcase. Unofficial.
                    </div>
                    <div>
                        Classified Data // Clearance Level 5 Required
                    </div>
                </div>
            </div>
        </footer>
    );
}
