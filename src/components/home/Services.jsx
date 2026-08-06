import React from 'react';
import { motion } from 'framer-motion';
import { FiLayers, FiServer, FiCpu, FiDatabase, FiLayout, FiCode, FiArrowUpRight } from 'react-icons/fi';
import { services } from '../../data/portfolioData';

const serviceIcons = {
  FiLayers: FiLayers,
  FiServer: FiServer,
  FiCpu: FiCpu,
  FiDatabase: FiDatabase,
  FiLayout: FiLayout,
  FiCode: FiCode
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-electric-blue text-xs font-mono tracking-widest uppercase mb-3">
            <FiLayers className="w-3.5 h-3.5" />
            <span>SOLUTIONS & OFFERINGS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering <span className="gradient-text-blue">Services</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue to-accent-magenta rounded-full mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const IconComponent = serviceIcons[service.icon] || FiCode;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl relative group flex flex-col justify-between overflow-hidden"
              >
                {/* Background Glow */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl group-hover:bg-accent-magenta/15 transition-all duration-500" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-blue-400/10 text-electric-blue border border-blue-500/30 group-hover:border-accent-magenta/40 group-hover:text-accent-magenta transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold text-muted-text">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-electric-blue transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-secondary-text leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-electric-blue group-hover:text-accent-magenta transition-colors">
                  <span>Get In Touch</span>
                  <FiArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
