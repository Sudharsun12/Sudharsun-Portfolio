import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiUser, FiAward, FiBookOpen, FiCompass, 
  FiServer, FiLayers, FiCode, FiCpu, FiDatabase, FiCloud, FiActivity, FiGitBranch, FiBox, FiGitCommit 
} from 'react-icons/fi';
import { personalDetails, areasOfInterest, certifications, currentlyLearning } from '../../data/portfolioData';

const iconMap = {
  FiServer: FiServer,
  FiLayers: FiLayers,
  FiCode: FiCode,
  FiCpu: FiCpu,
  FiDatabase: FiDatabase,
  FiCloud: FiCloud,
  FiActivity: FiActivity,
  FiGitBranch: FiGitBranch,
  FiBox: FiBox,
  FiGitCommit: FiGitCommit,
  FiAward: FiAward,
  FiBarChart2: FiActivity,
  FiShield: FiCpu
};

export default function About() {
  return (
    <section id="about" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-electric-blue text-xs font-mono tracking-widest uppercase mb-3">
            <FiUser className="w-3.5 h-3.5" />
            <span>BACKGROUND & IDENTITY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="gradient-text-blue">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue to-accent-magenta rounded-full mt-4" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">

          {/* Left: Professional Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-electric-blue shadow-glow-blue" />
                Professional Summary
              </h3>

              <div className="space-y-4 text-secondary-text leading-relaxed text-sm sm:text-base">
                {personalDetails.fullSummary.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Areas of Interest Grid */}
            <div className="p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <FiCompass className="w-5 h-5 text-accent-magenta" />
                <span>Areas of Core Technical Interest</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {areasOfInterest.map((item, idx) => {
                  const IconComp = iconMap[item.icon] || FiCode;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-900/60 border border-blue-500/15 hover:border-blue-400/40 hover:bg-blue-600/10 transition-all duration-300 flex flex-col items-center text-center group"
                    >
                      <div className="p-2.5 rounded-xl bg-blue-600/15 text-electric-blue group-hover:text-accent-magenta transition-colors mb-2">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-white group-hover:text-electric-blue transition-colors">
                        {item.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Education Card */}
            <div className="p-8 rounded-3xl glass-card border border-blue-500/30 shadow-xl relative">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-blue-600/20 text-electric-blue border border-blue-500/30">
                    <FiBookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Education</h3>
                    <p className="text-xs text-muted-text font-mono">Academic Foundation</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/15 text-electric-blue text-xs font-mono font-bold">
                  {personalDetails.education.duration}
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                <h4 className="text-base font-extrabold text-white">
                  {personalDetails.education.degree}
                </h4>
                <p className="text-sm font-semibold text-electric-blue">
                  {personalDetails.education.field}
                </p>
                <p className="text-xs font-bold text-accent-magenta">
                  {personalDetails.education.institution}
                </p>
                <p className="text-xs text-secondary-text pt-2 leading-relaxed border-t border-slate-800/80">
                  {personalDetails.education.description}
                </p>
              </div>
            </div>

            {/* Certifications Card */}
            <div className="p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <FiAward className="w-5 h-5 text-accent-magenta" />
                <span>Certifications</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3.5 rounded-2xl bg-slate-900/60 border border-blue-500/15 hover:border-blue-400/40 transition-all duration-300"
                  >
                    <p className="text-xs font-bold text-white mb-1 line-clamp-1">
                      {cert.title}
                    </p>
                    <p className="text-[10px] text-muted-text mb-2">
                      {cert.issuer}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {cert.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[9px] font-mono bg-blue-600/15 text-electric-blue border border-blue-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* Currently Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Currently Learning & Expanding Expertise
              </h3>
              <p className="text-xs text-muted-text mt-1">
                Constantly upgrading domain knowledge with modern cloud & infrastructure standards
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentlyLearning.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-900/60 border border-blue-500/15 hover:border-blue-400/30 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white flex items-center gap-2">
                    <FiBox className="w-4 h-4 text-electric-blue" />
                    {item.name}
                  </span>
                  <span className="text-xs font-mono font-bold text-accent-magenta">
                    {item.progress}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-blue via-electric-blue to-accent-magenta rounded-full"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
