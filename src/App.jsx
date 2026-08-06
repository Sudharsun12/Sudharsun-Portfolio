import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BackgroundEffects from './components/common/BackgroundEffects';
import CustomCursor from './components/common/CustomCursor';
import LoadingScreen from './components/common/LoadingScreen';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ResumeModal from './components/common/ResumeModal';
import NotFound from './components/common/NotFound';

import Hero from './components/home/Hero';
import About from './components/home/About';
import Experience from './components/home/Experience';
import Skills from './components/home/Skills';
import Services from './components/home/Services';
import Projects from './components/home/Projects';
import Achievements from './components/home/Achievements';
import GitHubSection from './components/home/GitHubSection';
import Contact from './components/home/Contact';

function PortfolioMain() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-dark-bg text-primary-text font-sans selection:bg-blue-600/30 selection:text-white">
      {/* Dynamic Animated Canvas & Aurora Background */}
      <BackgroundEffects />

      {/* Interactive Mouse Glow Spotlight */}
      <CustomCursor />

      {/* Sticky Navigation Header */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Page Sections */}
      <main className="relative z-10 space-y-12">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Achievements />
        <GitHubSection />
        <Contact />
      </main>

      {/* Glass Footer */}
      <Footer />

      {/* Interactive Resume View & Download Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <Router>
          <Routes>
            <Route path="/" element={<PortfolioMain />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      )}
    </>
  );
}
