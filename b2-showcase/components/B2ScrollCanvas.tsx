"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface B2ScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function B2ScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: B2ScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        // Preload all frames
        const preloadImages = async () => {
            const promises = [];
            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                img.src = `${imageFolderPath}/${i}.jpg`;
                promises.push(
                    new Promise((resolve, reject) => {
                        img.onload = () => resolve(img);
                        img.onerror = reject;
                    })
                );
                imagesRef.current.push(img);
            }
            try {
                await Promise.all(promises);
                setLoaded(true);
            } catch (e) {
                console.error("Failed to preload images", e);
            }
        };
        preloadImages();
    }, [totalFrames, imageFolderPath]);

    useEffect(() => {
        if (!loaded) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Handle high DPI / Retina displays
        const setupCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
            canvas.style.width = `${rect.width}px`;
            canvas.style.height = `${rect.height}px`;

            // Draw initial frame if we have it
            if (imagesRef.current[0]) {
                drawFrame(0);
            }
        };

        const drawFrame = (frameIndex: number) => {
            const img = imagesRef.current[frameIndex];
            if (!img) return;

            const rect = canvas.getBoundingClientRect();
            const canvasRatio = rect.width / rect.height;
            const imgRatio = img.width / img.height;

            let drawWidth = rect.width;
            let drawHeight = rect.height;
            let offsetX = 0;
            let offsetY = 0;

            // Handle object-fit: contain logic inside the canvas
            if (canvasRatio > imgRatio) {
                // Canvas is wider than image relative to height
                drawWidth = rect.height * imgRatio;
                offsetX = (rect.width - drawWidth) / 2;
            } else {
                // Canvas is taller than image relative to width
                drawHeight = rect.width / imgRatio;
                offsetY = (rect.height - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, rect.width, rect.height);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        };

        setupCanvas();

        window.addEventListener("resize", setupCanvas);
        return () => window.removeEventListener("resize", setupCanvas);
    }, [loaded]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!loaded || !canvasRef.current || !imagesRef.current.length) return;

        // Map 0 -> 1 progress to 0 -> totalFrames - 1
        const frameIndex = Math.floor(latest * (totalFrames - 1));
        const safeIndex = Math.max(0, Math.min(frameIndex, totalFrames - 1));

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[safeIndex];
        if (!img) return;

        const rect = canvas.getBoundingClientRect();
        const canvasRatio = rect.width / rect.height;
        const imgRatio = img.width / img.height;

        let drawWidth = rect.width;
        let drawHeight = rect.height;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
            drawWidth = rect.height * imgRatio;
            offsetX = (rect.width - drawWidth) / 2;
        } else {
            drawHeight = rect.width / imgRatio;
            offsetY = (rect.height - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    });

    return (
        <div className="absolute inset-0 z-0 bg-stealth-black">
            {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center text-signal-white font-orbitron tracking-widest text-sm animate-pulse">
                    INITIALIZING SYSTEMS...
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
                style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease-in" }}
            />
        </div>
    );
}
