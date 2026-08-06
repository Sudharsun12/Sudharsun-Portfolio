import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCheckCircle, FiBriefcase, FiCpu, FiUsers, FiTrendingUp } from 'react-icons/fi';
import { achievements } from '../../data/portfolioData';

const achievementIcons = {
  FiBriefcase: FiBriefcase,
  FiCheckCircle: FiCheckCircle,
  FiCpu: FiCpu,
  FiUsers: FiUsers,
  FiTrendingUp: FiTrendingUp,
  FiAward: FiAward
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-electric-blue text-xs font-mono tracking-widest uppercase mb-3">
            <FiAward className="w-3.5 h-3.5" />
            <span>MILESTONES & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Key <span className="gradient-text-blue">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue to-accent-magenta rounded-full mt-4" />
        </div>

        {/* Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, idx) => {
            const IconComponent = achievementIcons[ach.icon] || FiAward;

            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-3xl glass-card border border-blue-500/20 shadow-xl flex flex-col justify-between hover:border-blue-400/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-fuchsia-600/20 text-electric-blue border border-blue-500/30 group-hover:text-accent-magenta transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-blue-600/15 text-electric-blue border border-blue-500/20">
                      {ach.highlight}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-electric-blue transition-colors">
                    {ach.title}
                  </h3>

                  <p className="text-xs text-secondary-text leading-relaxed">
                    {ach.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-muted-text">
                  <span>Timestamp</span>
                  <span className="text-white font-semibold">{ach.date}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
