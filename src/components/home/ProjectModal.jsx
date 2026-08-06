import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiGithub, FiExternalLink, FiCheckCircle, FiCpu, FiAward, FiCode, FiLayers } from 'react-icons/fi';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl glass-card border border-blue-500/30 shadow-2xl overflow-hidden"
        >
          {/* Top Banner Header */}
          <div className="relative p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-600/20 text-electric-blue border border-blue-500/30">
                    {project.category}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-fuchsia-600/20 text-accent-magenta border border-fuchsia-500/30">
                    {project.badge}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  {project.title}
                </h2>
              </div>

              <button
                onClick={onClose}
                className="p-2.5 rounded-xl text-secondary-text hover:text-white hover:bg-slate-800 transition-colors shrink-0"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Modal Body Scroll */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-secondary-text text-sm">

            {/* Overview */}
            <div>
              <h3 className="text-xs font-mono tracking-widest text-muted-text uppercase mb-2 flex items-center gap-2">
                <FiLayers className="w-4 h-4 text-electric-blue" />
                <span>Project Overview</span>
              </h3>
              <p className="text-base text-white leading-relaxed font-medium">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Features Grid */}
            <div>
              <h3 className="text-xs font-mono tracking-widest text-muted-text uppercase mb-3 flex items-center gap-2">
                <FiCheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Key Technical Features</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-3 rounded-xl bg-slate-900/60 border border-blue-500/15 flex items-center gap-2.5 text-xs text-white"
                  >
                    <span className="w-2 h-2 rounded-full bg-electric-blue shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div>
              <h3 className="text-xs font-mono tracking-widest text-muted-text uppercase mb-3 flex items-center gap-2">
                <FiCode className="w-4 h-4 text-accent-magenta" />
                <span>Technology Stack & Tools</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold bg-blue-600/15 text-electric-blue border border-blue-500/25"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Engineering Challenges & Outcomes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                <h4 className="text-xs font-bold text-accent-magenta flex items-center gap-1.5">
                  <FiCpu className="w-4 h-4" />
                  Engineering Challenge
                </h4>
                <p className="text-xs text-secondary-text leading-relaxed pt-1">
                  {project.challenges || "Optimizing data handling and ensuring rapid response time under heavy workload."}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <FiAward className="w-4 h-4" />
                  Key Outcomes
                </h4>
                <p className="text-xs text-secondary-text leading-relaxed pt-1">
                  {project.outcomes || "Delivered stable code architecture with clean interface and robust backend security."}
                </p>
              </div>
            </div>

          </div>

          {/* Modal Footer Links */}
          <div className="p-6 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl text-xs font-semibold text-secondary-text hover:text-white bg-slate-800 transition-colors"
            >
              Close Window
            </button>

            <div className="flex items-center gap-3">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 border border-blue-500/20 text-white hover:bg-slate-700 transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                <span>View Code</span>
              </a>
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-primary-blue to-accent-magenta text-white shadow-glow-blue hover:shadow-glow-magenta transition-all"
              >
                <FiExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
