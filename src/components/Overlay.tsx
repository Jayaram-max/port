"use client";

import { MotionValue, motion, useTransform } from "framer-motion";

interface OverlayProps {
    scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
    // Section 1: 0% scroll (Start)
    const opacity1 = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

    // Section 2: 30% scroll (Middle)
    const opacity2 = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.15, 0.45], [100, -100]);

    // Section 3: 60% scroll (End of sequence)
    const opacity3 = useTransform(scrollYProgress, [0.45, 0.6, 0.75], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.45, 0.75], [100, -100]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center text-white mix-blend-difference">

            {/* Section 1 - Center */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute w-full flex flex-col items-center justify-center p-4"
            >
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-4 text-center">
                    JAYARAM
                </h1>
                <p className="text-xl md:text-3xl font-light tracking-wide text-gray-200">
                    UI & UX DESIGNER
                </p>
            </motion.div>

            {/* Section 2 - Left Aligned */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute w-full flex justify-start pl-10 md:pl-32 pr-10"
            >
                <div className="max-w-3xl">
                    <h2 className="text-5xl md:text-7xl font-semibold leading-tight">
                        I build digital <br />
                        <span className="italic">experiences.</span>
                    </h2>
                </div>
            </motion.div>

            {/* Section 3 - Right Aligned */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute w-full flex justify-end pr-10 md:pr-32 pl-10"
            >
                <div className="max-w-3xl text-right">
                    <h2 className="text-5xl md:text-7xl font-semibold leading-tight">
                        Bridging design <br />
                        and <span className="font-mono text-4xl md:text-6xl text-purple-300">engineering.</span>
                    </h2>
                </div>
            </motion.div>

        </div>
    );
}
