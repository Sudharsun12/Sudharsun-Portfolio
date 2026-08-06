import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload, FiCheckCircle, FiFileText, FiBriefcase, FiBookOpen, FiCode, FiAward } from 'react-icons/fi';
import confetti from 'canvas-confetti';
import { personalDetails, experiences } from '../../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const triggerDownload = () => {
    // Launch celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#2563EB', '#3B82F6', '#D946EF', '#EC4899']
    });

    // Create a mock clean resume plain text / blob download
    const resumeText = `
SUDHARSUN A
Software Engineer @ Stackly
Email: ${personalDetails.email}
GitHub: ${personalDetails.github}
LinkedIn: ${personalDetails.linkedin}
Location: Trichy, Tamil Nadu / Bengaluru, Karnataka

====================================================
PROFESSIONAL SUMMARY
====================================================
Software Engineer currently working at Stackly in Bengaluru, specializing in modern full-stack web applications, scalable REST API design, Python Flask microservices, and MySQL relational databases. SASTRA CSBS graduate with strong foundation in data structures, algorithms, and agile software development.

====================================================
WORK EXPERIENCE
====================================================
Software Engineer | Stackly, Bengaluru
March 2026 – Present
• Developed responsive full-stack web applications using React and Python Flask.
• Designed scalable REST APIs with secure JWT authentication and RBAC.
• Built authentication and authorization systems for role-based access.
• Implemented CRUD applications and integrated MySQL databases with optimized indexing.
• Collaborated across cross-functional teams using Git, GitHub, and Agile sprints.

Data Analyst Intern | MANASIO Pvt. Ltd., Bengaluru
June 2024 – July 2024
• Extracted, cleaned, and transformed large business datasets using Python and SQL.
• Automated weekly data report generation using Pandas and automated scripts.

====================================================
EDUCATION
====================================================
Bachelor of Technology in Computer Science and Business Systems
SASTRA Deemed University (2021 – 2025)

====================================================
TECHNICAL SKILLS
====================================================
• Languages & Frameworks: Python, Flask, JavaScript, React.js, Node.js, Express.js, HTML5, CSS3, Tailwind CSS, Bootstrap
• Databases & APIs: MySQL, MongoDB, RESTful APIs, JSON
• Developer Tools: Git, GitHub, VS Code, Postman, Netlify, Vercel
• Core Concepts: Authentication, Authorization, CRUD, API Integration, Responsive Design, System Design, Agile

====================================================
FEATURED PROJECTS
====================================================
1. Library Management System (Python, Flask, MySQL, React)
2. Student Grade Tracker API (Flask, MySQL, REST API)
3. Expense Tracker (Python, Flask, MySQL)
4. Fish Disease Detection using Explainable AI (ResNet50, GradCAM, LIME)
`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sudharsun_A_Software_Engineer_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl glass-card border border-blue-500/30 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-600/20 text-electric-blue border border-blue-500/30">
                <FiFileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Resume Overview</h3>
                <p className="text-xs text-electric-blue font-mono uppercase tracking-wider">
                  Sudharsun A • Software Engineer
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-secondary-text hover:text-white hover:bg-slate-800 transition-colors"
            >
              <FiX className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto space-y-6 text-sm text-secondary-text">
            {/* Quick Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/70 border border-blue-500/15">
                <div className="flex items-center gap-2 text-electric-blue font-semibold mb-1">
                  <FiBriefcase className="w-4 h-4" />
                  <span>Current Role</span>
                </div>
                <p className="text-white font-medium">Software Engineer</p>
                <p className="text-xs text-muted-text">Stackly (Bengaluru)</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/70 border border-blue-500/15">
                <div className="flex items-center gap-2 text-accent-magenta font-semibold mb-1">
                  <FiBookOpen className="w-4 h-4" />
                  <span>Degree</span>
                </div>
                <p className="text-white font-medium">B.Tech CSBS</p>
                <p className="text-xs text-muted-text">SASTRA University ('25)</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/70 border border-blue-500/15">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
                  <FiCode className="w-4 h-4" />
                  <span>Core Stack</span>
                </div>
                <p className="text-white font-medium">Python, Flask, React</p>
                <p className="text-xs text-muted-text">MySQL, REST APIs</p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono tracking-widest text-muted-text uppercase">
                Key Professional Competencies
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/40 border border-blue-500/10">
                  <FiCheckCircle className="w-4 h-4 text-electric-blue shrink-0" />
                  <span>Full-Stack Web App Engineering</span>
                </li>
                <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/40 border border-blue-500/10">
                  <FiCheckCircle className="w-4 h-4 text-electric-blue shrink-0" />
                  <span>Scalable REST API Design & Postman Testing</span>
                </li>
                <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/40 border border-blue-500/10">
                  <FiCheckCircle className="w-4 h-4 text-electric-blue shrink-0" />
                  <span>Authentication & RBAC Security Systems</span>
                </li>
                <li className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/40 border border-blue-500/10">
                  <FiCheckCircle className="w-4 h-4 text-electric-blue shrink-0" />
                  <span>MySQL Database Schema & Query Optimization</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-slate-800 bg-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-muted-text">
              Click download to get official formatted document
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-secondary-text hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors w-1/2 sm:w-auto"
              >
                Close
              </button>
              <button
                onClick={triggerDownload}
                className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-primary-blue via-electric-blue to-accent-magenta text-white shadow-glow-blue hover:shadow-glow-magenta transition-all duration-300 transform hover:-translate-y-0.5 w-1/2 sm:w-auto"
              >
                <FiDownload className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
