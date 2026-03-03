"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import B2ScrollCanvas from "@/components/B2ScrollCanvas";
import B2Experience from "@/components/B2Experience";
import SpecsGrid from "@/components/SpecsGrid";
import SystemsOverview from "@/components/SystemsOverview";
import Capabilities from "@/components/Capabilities";
import Footer from "@/components/Footer";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Master scroll control for the sequence
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-stealth-black min-h-screen">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-stealth-black">
          <B2ScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={240}
            imageFolderPath="/images/b2-sequence"
          />
          <B2Experience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-stealth-black">
        <SpecsGrid />
        <SystemsOverview />
        <Capabilities />
        <Footer />
      </div>
    </main>
  );
}
