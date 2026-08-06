import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiStar, FiGitBranch, FiUsers, FiBookOpen, FiExternalLink, FiCode, FiActivity } from 'react-icons/fi';
import { useGitHubData } from '../../hooks/useGitHubData';

export default function GitHubSection() {
  const { user, repos, languages, totalStars, loading } = useGitHubData('Sudharsun12');

  return (
    <section id="github" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-electric-blue text-xs font-mono tracking-widest uppercase mb-3">
            <FiGithub className="w-3.5 h-3.5" />
            <span>OPEN SOURCE & CODE ACTIVITY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            GitHub <span className="gradient-text-blue">Integration</span>
          </h2>
          <p className="text-sm text-secondary-text max-w-xl mt-3">
            Live fetching from GitHub API for user <span className="text-electric-blue font-mono font-bold">@Sudharsun12</span>
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue to-accent-magenta rounded-full mt-4" />
        </div>

        {/* Profile Card & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">

          {/* Left: GitHub Profile Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-5 mb-6">
                <div className="relative">
                  <img
                    src={user.avatar_url || "https://github.com/Sudharsun12.png"}
                    alt="Sudharsun A GitHub Avatar"
                    className="w-20 h-20 rounded-2xl border-2 border-electric-blue shadow-glow-blue object-cover"
                    onError={(e) => {
                      e.target.src = "https://ui-avatars.com/api/?name=Sudharsun+A&background=2563EB&color=fff";
                    }}
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-950 border border-blue-500/40 flex items-center justify-center text-electric-blue">
                    <FiGithub className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white">
                    {user.name || "Sudharsun A"}
                  </h3>
                  <p className="text-sm font-mono text-electric-blue font-semibold">
                    @{user.login || "Sudharsun12"}
                  </p>
                  <p className="text-xs text-muted-text mt-1">
                    {user.company || "@Stackly"} • Bengaluru
                  </p>
                </div>
              </div>

              <p className="text-xs text-secondary-text leading-relaxed mb-6">
                {user.bio || "Software Engineer @ Stackly | Building full-stack web applications and REST APIs."}
              </p>

              {/* GitHub Metrics */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900/60 border border-blue-500/15 mb-6 text-center">
                <div>
                  <span className="text-lg font-bold font-mono text-white block">
                    {user.public_repos || 18}
                  </span>
                  <span className="text-[10px] text-muted-text uppercase font-mono">Repos</span>
                </div>

                <div>
                  <span className="text-lg font-bold font-mono text-electric-blue block">
                    {user.followers || 42}
                  </span>
                  <span className="text-[10px] text-muted-text uppercase font-mono">Followers</span>
                </div>

                <div>
                  <span className="text-lg font-bold font-mono text-accent-magenta block">
                    {totalStars}
                  </span>
                  <span className="text-[10px] text-muted-text uppercase font-mono">Total Stars</span>
                </div>
              </div>
            </div>

            <a
              href={user.html_url || "https://github.com/Sudharsun12"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-primary-blue to-electric-blue hover:from-primary-blue hover:to-accent-magenta text-white shadow-glow-blue transition-all"
            >
              <FiGithub className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
              <FiExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Right: Primary Languages Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 p-8 rounded-3xl glass-card border border-blue-500/20 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FiCode className="w-5 h-5 text-electric-blue" />
                  <span>Primary Languages Breakdown</span>
                </h3>
                <span className="text-xs font-mono text-muted-text">Code Stats</span>
              </div>

              {/* Languages Progress Stack */}
              <div className="space-y-4 mb-8">
                {languages.map((lang, lIdx) => (
                  <div key={lIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-white flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                        {lang.name}
                      </span>
                      <span className="font-mono text-electric-blue font-bold">{lang.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Contribution Activity Placeholder Visual */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-blue-500/15">
                <div className="flex items-center justify-between mb-3 text-xs">
                  <span className="font-mono text-muted-text flex items-center gap-1.5">
                    <FiActivity className="w-4 h-4 text-emerald-400" />
                    <span>Contribution Graph Activity</span>
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">Active Contributor</span>
                </div>
                {/* Simulated Commit Blocks */}
                <div className="grid grid-cols-16 gap-1 h-12">
                  {Array.from({ length: 48 }).map((_, cIdx) => {
                    const intensity = [
                      'bg-slate-800',
                      'bg-blue-950',
                      'bg-blue-700/60',
                      'bg-blue-500',
                      'bg-accent-magenta/80'
                    ][Math.floor(Math.random() * 5)];

                    return (
                      <div
                        key={cIdx}
                        className={`rounded-xs ${intensity} hover:scale-125 transition-transform`}
                        title="Commit activity"
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Pinned Repositories Grid */}
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <FiBookOpen className="w-5 h-5 text-accent-magenta" />
          <span>Latest Repositories</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo, rIdx) => (
            <motion.div
              key={repo.id || rIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: rIdx * 0.08 }}
              className="p-6 rounded-3xl glass-card border border-blue-500/20 shadow-xl flex flex-col justify-between hover:border-blue-400/40 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-base font-bold text-white group-hover:text-electric-blue transition-colors line-clamp-1">
                    {repo.name}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-blue-600/15 text-electric-blue">
                    Public
                  </span>
                </div>

                <p className="text-xs text-secondary-text leading-relaxed mb-4 line-clamp-2">
                  {repo.description || "Open source software project repository."}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-muted-text flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-electric-blue" />
                  {repo.language || "Python"}
                </span>

                <div className="flex items-center gap-3 text-secondary-text">
                  <span className="flex items-center gap-1">
                    <FiStar className="w-3.5 h-3.5 text-yellow-400" />
                    {repo.stargazers_count || 0}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiGitBranch className="w-3.5 h-3.5 text-accent-magenta" />
                    {repo.forks_count || 0}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
