"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "Neon Nexus",
        category: "Web Application",
        description: "A futuristic dashboard for managing IoT devices with real-time data visualization."
    },
    {
        title: "Aura Stream",
        category: "Mobile Design",
        description: "Music streaming platform focusing on ambient aesthetics and social listening."
    },
    {
        title: "Zenith AI",
        category: "Landing Page",
        description: "High-converting landing page for a generative AI startup featuring 3D interactions."
    },
    {
        title: "Echo Vault",
        category: "System Architecture",
        description: "Decentralized storage solution with focus on privacy and speed."
    }
];

export default function Projects() {
    return (
        <section className="min-h-screen bg-[#121212] py-24 px-4 md:px-12 relative z-20">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-16 tracking-tight"
                >
                    Selected Works
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden hover:border-white/20 transition-all duration-300"
                        >
                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                            <div className="relative z-10">
                                <span className="text-sm font-mono text-purple-400 mb-2 block tracking-wider uppercase">
                                    {project.category}
                                </span>
                                <h3 className="text-3xl font-semibold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-blue-300 transition-all">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="mt-8 flex items-center gap-4">
                                    <button className="px-6 py-2 rounded-full border border-white/20 text-white text-sm hover:bg-white hover:text-black transition-colors">
                                        View Case Study
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
