import React from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiAlertTriangle } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-dark-bg text-white relative z-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full p-8 rounded-3xl glass-card border border-blue-500/30 text-center shadow-2xl"
      >
        <div className="w-16 h-16 rounded-2xl bg-blue-600/20 text-electric-blue border border-blue-500/30 flex items-center justify-center mx-auto mb-6 shadow-glow-blue">
          <FiAlertTriangle className="w-8 h-8" />
        </div>

        <h1 className="text-6xl font-extrabold font-mono gradient-text-hero mb-2">404</h1>
        <h2 className="text-xl font-bold text-white mb-3">Page Not Found</h2>
        <p className="text-xs text-secondary-text mb-8 leading-relaxed">
          The requested page route does not exist or has been moved. Return back to the portfolio home page.
        </p>

        <a
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-primary-blue to-accent-magenta text-white shadow-glow-blue hover:shadow-glow-magenta transition-all"
        >
          <FiHome className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </a>
      </motion.div>
    </div>
  );
}
