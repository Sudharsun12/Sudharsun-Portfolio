import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiSearch, FiGithub, FiExternalLink, FiLayers, FiInfo, FiEye } from 'react-icons/fi';
import { projects } from '../../data/portfolioData';
import ProjectModal from './ProjectModal';

const categories = ["All", "Frontend", "Backend", "Full Stack", "REST APIs", "Machine Learning"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Filter project list
  const filteredProjects = projects.filter((proj) => {
    const matchesCategory = selectedCategory === "All" || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-electric-blue text-xs font-mono tracking-widest uppercase mb-3">
            <FiCode className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="gradient-text-blue">Projects</span>
          </h2>
          <p className="text-sm text-secondary-text max-w-xl mt-3">
            Exploration of full-stack web platforms, RESTful backend APIs, database management systems, and explainable AI research.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue to-accent-magenta rounded-full mt-4" />
        </div>

        {/* Search & Category Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">

          {/* Search Input Bar */}
          <div className="relative w-full md:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-text" />
            <input
              type="text"
              placeholder="Search projects by name or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl glass-card text-xs text-white placeholder-muted-text focus:outline-none focus:border-electric-blue transition-colors"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 justify-center">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-blue to-accent-magenta text-white shadow-glow-blue scale-105'
                      : 'glass-card text-secondary-text hover:text-white hover:border-blue-500/30'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-3xl glass-card border border-blue-500/20 max-w-md mx-auto">
            <FiLayers className="w-10 h-10 text-muted-text mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">No Projects Found</h3>
            <p className="text-xs text-muted-text">Try tweaking your search query or selecting a different category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group p-6 rounded-3xl glass-card border border-blue-500/20 shadow-xl flex flex-col justify-between hover:border-blue-400/40 transition-all duration-300 relative overflow-hidden"
              >
                {/* Top Card Visual Gradient Banner */}
                <div className={`w-full h-44 rounded-2xl bg-gradient-to-br ${proj.gradient} p-5 flex flex-col justify-between border border-blue-500/10 mb-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300`}>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-950/80 text-electric-blue border border-blue-500/30 backdrop-blur-md">
                      {proj.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-fuchsia-600/30 text-accent-magenta border border-fuchsia-500/30 backdrop-blur-md">
                      {proj.badge}
                    </span>
                  </div>

                  <div className="flex items-end justify-between">
                    <h3 className="text-lg font-bold text-white drop-shadow-md group-hover:text-electric-blue transition-colors">
                      {proj.title}
                    </h3>
                    <button
                      onClick={() => setActiveModalProject(proj)}
                      className="p-2 rounded-xl bg-slate-950/80 text-white hover:text-accent-magenta border border-blue-500/30 backdrop-blur-md"
                      title="Quick Preview"
                    >
                      <FiEye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Card Description */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-secondary-text leading-relaxed mb-4 line-clamp-3">
                      {proj.description}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {proj.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium bg-slate-900 text-electric-blue border border-blue-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <button
                      onClick={() => setActiveModalProject(proj)}
                      className="text-xs font-semibold text-electric-blue hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <FiInfo className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={proj.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-slate-900 text-secondary-text hover:text-white hover:bg-slate-800 transition-colors"
                        title="GitHub Repo"
                      >
                        <FiGithub className="w-4 h-4" />
                      </a>
                      <a
                        href={proj.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-blue-600/20 text-electric-blue hover:text-white hover:bg-primary-blue transition-colors"
                        title="Live Demo"
                      >
                        <FiExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Modal Popup */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />

      </div>
    </section>
  );
}
