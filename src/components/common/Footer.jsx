import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp, FiHeart } from 'react-icons/fi';
import { personalDetails } from '../../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-blue-500/15 bg-slate-950/80 backdrop-blur-xl pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-slate-800/80">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-blue to-accent-magenta p-0.5 shadow-glow-blue">
                <div className="w-full h-full bg-dark-bg rounded-[10px] flex items-center justify-center font-bold text-white font-mono text-sm">
                  SA
                </div>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {personalDetails.name}
              </span>
            </div>
            <p className="text-sm text-electric-blue font-medium mb-1">
              Software Engineer @ Stackly
            </p>
            <p className="text-xs text-muted-text max-w-md">
              Building scalable full-stack applications, secure backend systems, and modern web experiences in Bengaluru, India.
            </p>
          </div>

          {/* Quick Links & Socials */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-4">
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-blue-500/20 text-secondary-text hover:text-white hover:border-blue-400 hover:bg-blue-600/20 transition-all duration-300 shadow-glass"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href={personalDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-blue-500/20 text-secondary-text hover:text-white hover:border-blue-400 hover:bg-blue-600/20 transition-all duration-300 shadow-glass"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalDetails.email}`}
                className="p-3 rounded-xl bg-slate-900 border border-blue-500/20 text-secondary-text hover:text-white hover:border-blue-400 hover:bg-blue-600/20 transition-all duration-300 shadow-glass"
                aria-label="Email"
              >
                <FiMail className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600/10 border border-blue-500/30 text-xs font-semibold text-electric-blue hover:text-white hover:bg-primary-blue hover:border-transparent transition-all duration-300 group shadow-glow-blue"
            >
              <span>Back To Top</span>
              <FiArrowUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-text gap-4">
          <p>© {new Date().getFullYear()} Sudharsun A. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <FiHeart className="w-3.5 h-3.5 text-accent-magenta inline" /> using React, Vite & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
