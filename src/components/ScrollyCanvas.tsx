"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Overlay from "./Overlay";

export default function ScrollyCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const frameCount = 192;

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadPromises = Array.from({ length: frameCount }, (_, i) => {
                return new Promise<HTMLImageElement>((resolve, _) => {
                    const img = new Image();
                    const fileName = (i + 1).toString().padStart(5, "0") + ".png";
                    img.src = `/sequence/${fileName}`;

                    img.onload = () => resolve(img);
                    img.onerror = (e) => {
                        console.error(`Failed to load image: ${fileName}`, e);
                        resolve(img);
                    };
                });
            });

            try {
                const loaded = await Promise.all(loadPromises);
                setImages(loaded);
                setIsLoaded(true);
            } catch (err) {
                console.error("Error loading sequence images", err);
            }
        };

        loadImages();
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const img = images[index];

        if (!canvas || !ctx || !img) return;

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgRatio;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        const frameIndex = Math.floor(latest * (frameCount - 1));
        const clampedIndex = Math.max(0, Math.min(frameCount - 1, frameIndex));

        requestAnimationFrame(() => renderFrame(clampedIndex));
    });

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Initial draw
    useEffect(() => {
        if (isLoaded && canvasRef.current) {
            renderFrame(0);
        }
    }, [isLoaded]);

    return (
        <div ref={containerRef} className="h-[500vh] relative bg-[#121212]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full block"
                />
                <Overlay scrollYProgress={scrollYProgress} />
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white bg-[#121212] z-50">
                        <div className="animate-pulse text-xl font-light tracking-widest">LOADING SEQUENCE...</div>
                    </div>
                )}
            </div>
        </div>
    );
}
