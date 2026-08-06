import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar, FiCheckCircle, FiChevronDown, FiChevronUp, FiFolder } from 'react-icons/fi';
import { experiences } from '../../data/portfolioData';

export default function Experience() {
  const [expandedId, setExpandedId] = useState('exp-1');

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-electric-blue text-xs font-mono tracking-widest uppercase mb-3">
            <FiBriefcase className="w-3.5 h-3.5" />
            <span>CAREER TRACK & INDUSTRY ROLES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work <span className="gradient-text-blue">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue to-accent-magenta rounded-full mt-4" />
        </div>

        {/* Vertical Animated Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Connector Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-blue via-electric-blue to-accent-magenta transform -translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isExpanded = expandedId === exp.id;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative flex flex-col sm:flex-row items-start"
                >
                  {/* Timeline Dot Node */}
                  <div className="absolute left-4 sm:left-1/2 top-6 transform -translate-x-1/2 z-20 flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-slate-950 border-2 border-electric-blue flex items-center justify-center shadow-glow-blue">
                      <div className="w-3.5 h-3.5 rounded-full bg-accent-magenta animate-pulse" />
                    </div>
                  </div>

                  {/* Card Container */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-10 sm:text-right' : 'sm:pl-10 sm:ml-auto'}`}>
                    <div className="p-6 sm:p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl relative group">

                      {/* Header Info */}
                      <div className="flex flex-col gap-2 mb-4">
                        <div className={`flex items-center gap-2 flex-wrap text-xs text-electric-blue font-mono font-bold ${isEven ? 'sm:justify-end' : ''}`}>
                          <span className="flex items-center gap-1 bg-blue-600/15 px-3 py-1 rounded-full border border-blue-500/20">
                            <FiCalendar className="w-3.5 h-3.5" />
                            {exp.period}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-mono">
                            {exp.type}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                          {exp.role}
                        </h3>

                        <div className={`flex items-center gap-2 text-sm font-bold text-accent-magenta ${isEven ? 'sm:justify-end' : ''}`}>
                          <span>{exp.company}</span>
                          <span className="text-slate-600">•</span>
                          <span className="text-xs text-muted-text font-normal flex items-center gap-1">
                            <FiMapPin className="w-3 h-3 text-electric-blue" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-secondary-text mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Toggle Details Button */}
                      <button
                        onClick={() => toggleExpand(exp.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-blue-500/15 text-xs font-semibold text-electric-blue hover:text-white transition-all`}
                      >
                        <span>Key Responsibilities & Deliverables</span>
                        {isExpanded ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
                      </button>

                      {/* Expanded Responsibilities */}
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-slate-800 space-y-4 text-left"
                        >
                          <div>
                            <h4 className="text-xs font-mono tracking-wider text-muted-text uppercase mb-3">
                              Responsibilities
                            </h4>
                            <ul className="space-y-2 text-xs text-secondary-text">
                              {exp.responsibilities.map((resp, rIdx) => (
                                <li key={rIdx} className="flex items-start gap-2">
                                  <FiCheckCircle className="w-3.5 h-3.5 text-electric-blue shrink-0 mt-0.5" />
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {exp.projectsWorked && (
                            <div>
                              <h4 className="text-xs font-mono tracking-wider text-muted-text uppercase mb-2 flex items-center gap-1.5">
                                <FiFolder className="w-3.5 h-3.5 text-accent-magenta" />
                                <span>Projects Contributed</span>
                              </h4>
                              <div className="flex flex-wrap gap-1.5">
                                {exp.projectsWorked.map((proj, pIdx) => (
                                  <span
                                    key={pIdx}
                                    className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800 text-white border border-slate-700"
                                  >
                                    {proj}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div>
                            <h4 className="text-xs font-mono tracking-wider text-muted-text uppercase mb-2">
                              Tech Stack Utilized
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.skills.map((skill, sIdx) => (
                                <span
                                  key={sIdx}
                                  className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-blue-600/15 text-electric-blue border border-blue-500/20"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
