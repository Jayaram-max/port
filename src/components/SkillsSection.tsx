'use client';

import { useState, useEffect, useRef, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
  icon: ReactNode;
  category: 'frontend' | 'design';
  color: string;
  gradient: string;
  description: string;
  tags: string[];
}

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'design'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const skills: Skill[] = [
    {
      name: 'HTML',
      level: 95,
      icon: (
        <svg viewBox="0 0 128 128" className="w-8 h-8">
          <path fill="#E34F26" d="M27.854 116.35l-7.973-89.403h88.227l-7.96 89.347-36.148 10.021z" />
          <path fill="#EF652A" d="M100.144 29.894l-7.159 80.383-28.985 8.033V29.894z" />
          <path fill="#EBEBEB" d="M64 54.102h-17.65l-1.221-13.682h18.871V29.894h-32.948l3.664 41.066H64zM64 89.336l-0.101 0.028-13.251-3.578-.847-9.503h-10.91l1.667 18.705 23.339 6.297z" />
          <path fill="#FFF" d="M64 54.102v11.088h12.564l-1.18 13.21-11.384 3.072v11.104l23.136-6.242 2.373-26.6h-25.509zM64 29.894v10.526h18.871l-0.938 10.526h-17.933v11.088h23.4l2.548-28.566z" />
        </svg>
      ),
      category: 'frontend',
      color: '#E34F26',
      gradient: 'from-orange-500 to-red-600',
      description: 'The backbone of the web, creating semantic and accessible content structures.',
      tags: ['HTML', 'Semantics', 'SEO', 'Accessibility']
    },
    {
      name: 'CSS',
      level: 95,
      icon: (
        <svg viewBox="0 0 128 128" className="w-8 h-8">
          <path fill="#1572B6" d="M27.854 116.35l-7.973-89.403h88.227l-7.96 89.347-36.148 10.021z" />
          <path fill="#33A9DC" d="M100.144 29.894l-7.159 80.383-28.985 8.033V29.894z" />
          <path fill="#EBEBEB" d="M64 54.102H47.112l-1.17 13.125H64v11.144l-12.012-3.243-.767-8.604H40.287l1.513 16.988L64 99.814v-10.478zM64 40.584V29.894H38.541l.938 10.526h24.521z" />
          <path fill="#FFF" d="M64 54.102v10.54h22.697l-2.14 23.996L64 94.621v11.088l23.339-6.307 3.322-37.218H64zM64 29.894v10.69h24.521l0.938-10.526H64z" />
        </svg>
      ),
      category: 'frontend',
      color: '#1572B6',
      gradient: 'from-blue-400 to-cyan-500',
      description: 'Crafting visually stunning and responsive layouts with modern CSS techniques.',
      tags: ['CSS', 'Flexbox', 'Grid', 'Animations']
    },
    {
      name: 'JavaScript',
      level: 90,
      icon: (
        <svg viewBox="0 0 128 128" className="w-8 h-8">
          <path fill="#F7DF1E" d="M1.408 1.408h125.184v125.184h-125.184z" />
          <path d="M116.331 103.744c-1.899-3.235-4.523-6.195-9.355-8.139-2.203-0.896-5.842-1.638-9.011-0.294-2.125 0.922-3.866 2.829-3.866 5.862 0 3.302 2.15 4.813 5.3 6.144l4.243 1.766c7.091 3.021 11.853 6.963 11.853 15.334 0 9.114-6.853 15.936-16.717 15.936-6.879 0-11.827-2.918-15.488-8.218 0 0-6.118 3.661-8.525 5.094 3.738 7.27 9.894 11.75 18.064 11.75 14.893 0 25.152-8.525 25.152-24.128 0-10.384-5.466-15.356-11.648-18.11l-4.243-1.869c-2.714-1.126-6.118-2.515-6.118-4.813 0-1.894 1.434-3.174 4.096-3.174 2.893 0 5.146 1.178 7.04 3.328 1.155 1.254 8.271-5.12 8.271-5.12zM57.651 86.8h1.126l-1.126 14.771c-3.123-5.222-7.514-8.086-13.67-8.086-11.123 0-20.941 9.818-20.941 24.333 0 14.541 9.382 24.819 19.334 24.819 6.221 0 11.149-2.918 14.592-8.038l0.947 7.04h11.149l-1.126-54.839h-11.411zM48.275 133.514c-6.828 0-11.75-5.389-11.75-15.046 0-9.632 4.923-15.046 11.75-15.046 6.853 0 11.75 5.414 11.75 15.046 0 9.658-4.897 15.046-11.75 15.046z" fill="#000" transform="translate(0 -15)" />
        </svg>
      ),
      category: 'frontend',
      color: '#F7DF1E',
      gradient: 'from-yellow-400 to-yellow-600',
      description: 'Powering interactivity and complex logic for modern dynamic web applications.',
      tags: ['ES6+', 'React', 'DOM', 'Algorithms']
    },
    {
      name: 'Figma',
      level: 92,
      icon: (
        <svg viewBox="0 0 128 128" className="w-8 h-8">
          <path fill="#F24E1E" d="M43 31.5c0-8.56 6.94-15.5 15.5-15.5H74v31H58.5C49.94 47 43 40.06 43 31.5z" />
          <path fill="#FF7262" d="M74 16h15.5c8.56 0 15.5 6.94 15.5 15.5S98.06 47 89.5 47H74V16z" />
          <path fill="#A259FF" d="M43 62.5C43 53.94 49.94 47 58.5 47H74v31H58.5C49.94 78 43 71.06 43 62.5z" />
          <path fill="#1ABCFE" d="M74 47h15.5c8.56 0 15.5 6.94 15.5 15.5S98.06 78 89.5 78H74V47z" />
          <path fill="#0ACF83" d="M43 93.5c0-8.56 6.94-15.5 15.5-15.5H74v15.5c0 8.56-6.94 15.5-15.5 15.5S43 102.06 43 93.5z" />
        </svg>
      ),
      category: 'design',
      color: '#F24E1E',
      gradient: 'from-purple-500 to-red-500',
      description: 'Collaborative interface design and interactive prototyping for seamless handoffs.',
      tags: ['UI/UX', 'Design Systems', 'Autolayout', 'Prototyping']
    },
    {
      name: 'Adobe XD',
      level: 85,
      icon: (
        <svg viewBox="0 0 128 128" className="w-8 h-8">
          <path fill="#2E001F" d="M0 0h128v128H0z" />
          <path fill="#FF2BC2" d="M44.43 38.64h11.23l7.9 14.47 7.9-14.47h11.24L69.57 64l13.13 25.36H71.46l-7.9-14.47-7.9 14.47H44.43L57.56 64 44.43 38.64zM84.72 38.64h14.93c16.27 0 24.35 8.35 24.35 25.36s-8.08 25.36-24.35 25.36H84.72V38.64zm10.74 41.22h3.58c8.98 0 13.61-4.17 13.61-15.86 0-11.69-4.63-15.86-13.61-15.86h-3.58v31.72z" />
        </svg>
      ),
      category: 'design',
      color: '#FF2BC2',
      gradient: 'from-pink-500 to-purple-600',
      description: 'Creating high-fidelity vector-based designs and interactive user experiences.',
      tags: ['Vector Design', 'Micro-interactions', 'Wireframing', 'UX']
    },
    {
      name: 'Framer',
      level: 88,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
          <path d="M12 2V8.66667H18.6667V2H12Z" fill="white" />
          <path d="M5.33334 8.66667V15.3333H12V8.66667H5.33334Z" fill="white" />
          <path d="M12 15.3333V8.66667H18.6667L12 15.3333Z" fill="white" />
          <path d="M5.33334 15.3333V22L12 15.3333H5.33334Z" fill="white" />
        </svg>
      ),
      category: 'design',
      color: '#0055FF',
      gradient: 'from-blue-500 to-indigo-600',
      description: 'Interactive prototyping and high-fidelity animations for the web.',
      tags: ['Motion', 'Prototyping', 'Interaction', 'React Support']
    }
  ];

  const filteredSkills = skills.filter(skill => {
    const matchesCategory = activeTab === 'all' || skill.category === activeTab;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="min-h-screen relative py-24 px-4 sm:px-6 overflow-hidden bg-[#050505]">
      {/* 1. New Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse mix-blend-screen" />
        <div className="absolute top-[40%] -right-[10%] w-[60%] h-[80%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse delay-700 mix-blend-screen" />
        <div className="absolute bottom-[10%] left-[20%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[100px] animate-pulse delay-1000 mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 brightness-150 contrast-150"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-20 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block"
          >
            <span className="py-2 px-4 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-purple-300">
              CONSTANTLY EVOLVING
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black text-white tracking-tight"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">Arsenal</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            A curated set of technologies I use to build scalable, high-performance digital solutions.
          </motion.p>
        </div>

        {/* 2. New Feature: Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 backdrop-blur-xl bg-white/5 border border-white/10 p-4 rounded-2xl">
          <div className="flex flex-wrap justify-center gap-2">
            {(['all', 'frontend', 'design'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab
                  ? 'bg-white text-black shadow-lg scale-105'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-auto">
            <input
              type="text"
              placeholder="Find a skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-purple-500 transition-colors pl-10"
            />
            <svg className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-50 blur transition duration-500"></div>
                <div className="relative h-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 hover:bg-[#111] transition-colors">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl bg-gradient-to-br ${skill.gradient} bg-opacity-20`}>
                      <span className="filter drop-shadow-lg">{skill.icon}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-white">{skill.level}%</span>
                      <div className="w-24 h-1.5 bg-gray-800 rounded-full mt-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className={`h-full bg-gradient-to-r ${skill.gradient}`}
                        />
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">{skill.name}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6 h-20 overflow-hidden">{skill.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-mono text-gray-300">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* 3. New Feature: Currently Learning Section */}
        <div className="border-t border-white/10 pt-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="md:w-1/3">
              <h3 className="text-3xl font-bold text-white mb-4">Currently Exploring</h3>
              <p className="text-gray-400">I never stop learning. Here are the technologies I'm actively researching and experimenting with right now.</p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {[
                { name: "WebAssembly", desc: "High-performance web code" },
                { name: "Rust", desc: "Systems programming for tooling" },
                { name: "Three.js Shaders", desc: "Advanced WebGL visual effects" },
                { name: "AI Agents", desc: "Autonomous LLM workflows" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <div>
                    <h4 className="text-white font-bold">{item.name}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;