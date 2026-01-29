'use client';

import { motion } from 'framer-motion';

const AboutSection = () => {
    return (
        <section className="min-h-screen relative flex items-center justify-center py-20 px-4 sm:px-6 overflow-hidden bg-[#0a0a0a]">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 -right-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/3 -left-20 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 brightness-150 contrast-150"></div>
            </div>

            <div className="relative w-full max-w-7xl mx-auto z-10 h-full flex flex-col justify-center">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center h-full">
                    {/* Left Side: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-10"
                    >
                        <div className="inline-block">
                            <span className="py-2.5 px-5 rounded-full bg-white/5 border border-white/10 text-base font-mono text-fuchsia-300">
                                WHO I AM
                            </span>
                        </div>

                        <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-tight tracking-tight">
                            Digital<br />Craftsman <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-indigo-400">
                                & Solver.
                            </span>
                        </h2>

                        <div className="space-y-8 text-xl md:text-2xl text-gray-400 leading-relaxed max-w-2xl font-light">
                            <p>
                                I am <strong className="text-white font-semibold">Jayaram</strong>, a <span className="text-white font-medium">2nd Year Computer Science & Engineering Student</span> with a relentless passion for building digital experiences.
                            </p>
                            <p>
                                Beyond the code, I am a <span className="text-white font-medium">UI & UX Designer</span> obsessed with pixel-perfect details. I bridge the gap between engineering and design to create products that feel alive.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-5 pt-6">
                            {[
                                { label: "Creative Developer", icon: "💻" },
                                { label: "UI/UX Designer", icon: "🎨" },
                                { label: "CSE Student", icon: "🎓" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-colors cursor-default">
                                    <span className="text-2xl">{item.icon}</span>
                                    <span className="text-base font-medium text-white">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side: Visual/Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative h-full flex flex-col justify-center"
                    >
                        <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[700px] bg-gradient-to-br from-white/5 to-white/0 rounded-[2.5rem] border border-white/10 backdrop-blur-3xl overflow-hidden p-10 flex flex-col justify-between"
                        >
                            {/* Decorative Design Elements */}
                            <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-500/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2"></div>

                            <div className="space-y-4 relative z-10">
                                <h3 className="text-3xl font-bold text-white">Design Philosophy</h3>
                                <p className="text-gray-400 text-lg">Minimalism meets functionality.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mt-auto">
                                <div className="p-8 bg-black/40 rounded-3xl border border-white/5 backdrop-blur-md">
                                    <div className="text-4xl md:text-5xl font-bold text-white mb-2">Fresher</div>
                                    <div className="text-base text-gray-400 font-medium">Ready to <br />Contribute</div>
                                </div>
                                <div className="p-8 bg-black/40 rounded-3xl border border-white/5 backdrop-blur-md">
                                    <div className="text-5xl md:text-6xl font-bold text-white mb-2">2+</div>
                                    <div className="text-base text-gray-400 font-medium">Projects<br />Completed</div>
                                </div>
                                <div className="p-8 bg-black/40 rounded-3xl border border-white/5 col-span-2 backdrop-blur-md">
                                    <div className="flex items-center gap-4 mb-3">
                                        <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
                                        <div className="text-base text-white font-bold">Available for work</div>
                                    </div>
                                    <p className="text-sm text-gray-500">Open to freelance projects and internships.</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-12 -left-12 md:left-[-30px] bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl shadow-2xl z-20 hidden md:block"
                        >
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black font-black text-3xl">
                                    J
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-xl">Jayaram</h4>
                                    <p className="text-sm text-gray-500 font-medium tracking-wide">PORTFOLIO 2026</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
