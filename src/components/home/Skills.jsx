import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiServer, FiDatabase, FiTool, FiCheckSquare, FiCpu } from 'react-icons/fi';
import { skillsCategories } from '../../data/portfolioData';

const categoryIcons = {
  Frontend: FiCode,
  Backend: FiServer,
  Database: FiDatabase,
  "Tools & Deployment": FiTool,
  "Core Concepts": FiCheckSquare
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categoriesList = ["All", ...skillsCategories.map(c => c.category)];

  const filteredCategories = activeCategory === "All"
    ? skillsCategories
    : skillsCategories.filter(c => c.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-electric-blue text-xs font-mono tracking-widest uppercase mb-3">
            <FiCpu className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="gradient-text-blue">Technologies</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue to-accent-magenta rounded-full mt-4" />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categoriesList.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-blue to-electric-blue text-white shadow-glow-blue scale-105'
                    : 'glass-card text-secondary-text hover:text-white hover:border-blue-500/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((catGroup, idx) => {
            const CategoryIcon = categoryIcons[catGroup.category] || FiCode;

            return (
              <motion.div
                key={catGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-3xl glass-card border border-blue-500/20 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-2xl bg-blue-600/20 text-electric-blue border border-blue-500/30">
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {catGroup.category}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {catGroup.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-white">{skill.name}</span>
                          <span className="font-mono text-muted-text">{skill.level}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: sIdx * 0.1 }}
                            className="h-full bg-gradient-to-r from-primary-blue via-electric-blue to-accent-magenta rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
