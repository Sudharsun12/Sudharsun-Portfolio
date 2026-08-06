import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMail, FiCode, FiLayers, FiCheck, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalDetails, typingRoles, statsData } from '../../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [typingIndex, setTypingIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect loop
  useEffect(() => {
    const currentRole = typingRoles[typingIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setTypingIndex((prev) => (prev + 1) % typingRoles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, typingIndex]);

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Hero Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Company Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-blue-500/30 w-max mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono tracking-wider text-secondary-text">
                Software Engineer @ <span className="text-electric-blue font-semibold">Stackly</span>
              </span>
              <span className="text-xs text-muted-text hidden sm:inline">| Bengaluru</span>
            </div>

            {/* Main Greeting Heading */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white mb-4 leading-none">
              Hi, I'm{' '}
              <span className="gradient-text-hero block mt-1">
                {personalDetails.name}
              </span>
            </h1>

            {/* Typing Subtitle */}
            <div className="h-10 sm:h-12 flex items-center mb-6 text-xl sm:text-3xl font-bold font-mono text-electric-blue">
              <span className="text-muted-text mr-2">&gt;</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-accent-magenta">
                {displayText}
              </span>
              <span className="animate-pulse text-accent-magenta ml-1">|</span>
            </div>

            {/* Short Bio Description */}
            <p className="text-base sm:text-lg text-secondary-text max-w-2xl leading-relaxed mb-8">
              {personalDetails.bioShort}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              {/* Primary */}
              <a
                href="#projects"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-primary-blue via-electric-blue to-accent-magenta hover:from-primary-blue hover:to-accent-magenta text-white shadow-glow-blue hover:shadow-glow-magenta transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <FiCode className="w-4 h-4" />
                <span>View Projects</span>
              </a>

              {/* Secondary */}
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold glass-card text-white hover:border-blue-400 hover:bg-blue-600/20 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <FiDownload className="w-4 h-4 text-electric-blue" />
                <span>Download Resume</span>
              </button>

              {/* Third */}
              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-secondary-text hover:text-white hover:bg-slate-800/60 border border-slate-800 transition-all duration-300"
              >
                <FiMail className="w-4 h-4 text-accent-magenta" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Links & Location */}
            <div className="flex items-center gap-6 pt-6 border-t border-slate-800/80 text-xs text-muted-text">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Location: Trichy / Bengaluru
              </span>
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-electric-blue transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Code Showcase & Avatar Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Background Glow Ring */}
            <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-primary-blue/30 to-accent-magenta/20 blur-3xl" />

            {/* Glass Code Editor Card */}
            <div className="relative w-full max-w-md rounded-3xl glass-card border border-blue-500/30 shadow-2xl p-6 overflow-hidden">
              {/* Window Bar Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-[11px] font-mono text-muted-text flex items-center gap-1">
                  <FiLayers className="w-3 h-3 text-electric-blue" />
                  <span>sudharsun.py</span>
                </div>
              </div>

              {/* Code Snippet Display */}
              <pre className="font-mono text-xs sm:text-sm text-secondary-text space-y-2 overflow-x-auto leading-relaxed">
                <code>
                  <div><span className="text-accent-magenta">class</span> <span className="text-blue-400">SoftwareEngineer</span>:</div>
                  <div className="pl-4"><span className="text-accent-magenta">def</span> <span className="text-blue-400">__init__</span>(self):</div>
                  <div className="pl-8">self.name = <span className="text-emerald-400">"{personalDetails.name}"</span></div>
                  <div className="pl-8">self.role = <span className="text-emerald-400">"Software Engineer"</span></div>
                  <div className="pl-8">self.company = <span className="text-emerald-400">"Stackly"</span></div>
                  <div className="pl-8">self.skills = [<span className="text-emerald-400">"Python"</span>, <span className="text-emerald-400">"Flask"</span>, <span className="text-emerald-400">"React"</span>, <span className="text-emerald-400">"MySQL"</span>]</div>
                  <br />
                  <div className="pl-4"><span className="text-accent-magenta">def</span> <span className="text-blue-400">get_status</span>(self):</div>
                  <div className="pl-8"><span className="text-accent-magenta">return</span> <span className="text-emerald-400">"Building scalable full-stack systems..."</span></div>
                </code>
              </pre>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mt-6 p-3 rounded-xl bg-slate-900/90 border border-blue-500/30 flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center text-electric-blue font-bold text-xs">
                    CS
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">SASTRA University</p>
                    <p className="text-[10px] text-muted-text">B.Tech CSBS (2021-2025)</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 font-mono">
                  Verified
                </span>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Stats Counter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl glass-card border border-blue-500/20 shadow-xl"
        >
          {statsData.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center p-3 text-center border-r last:border-r-0 border-slate-800">
              <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-accent-magenta font-mono mb-1">
                {stat.value}
              </span>
              <span className="text-xs font-medium text-secondary-text tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-xs text-muted-text hover:text-electric-blue transition-colors group"
          >
            <span>Scroll Down</span>
            <FiArrowDown className="w-4 h-4 animate-bounce text-electric-blue" />
          </a>
        </div>
      </div>
    </section>
  );
}
