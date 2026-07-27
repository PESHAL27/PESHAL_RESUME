import React from 'react';
import { motion } from 'framer-motion';
import { Github, GitCommit, GitPullRequest, Star, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const GithubGraph: React.FC = () => {
  // Mock contribution grid matrix for aesthetic visualization
  const weeks = 28;
  const daysPerWeek = 7;

  const getRandomIntensity = (w: number, d: number) => {
    const val = (w * 7 + d) % 5;
    if (val === 0) return 'bg-slate-200 dark:bg-slate-800/60';
    if (val === 1) return 'bg-blue-900/60 text-blue-300';
    if (val === 2) return 'bg-blue-600';
    if (val === 3) return 'bg-cyan-500';
    return 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]';
  };

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-slate-900 text-white">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-space font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  GitHub Contribution Activity
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  @PESHAL27 — Open Source & Code Commits
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-colors flex items-center space-x-2"
            >
              <span>Follow on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5 text-accent" />
            </a>
          </div>

          {/* GitHub Heatmap Grid */}
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[650px] flex gap-1.5 justify-center">
              {Array.from({ length: weeks }).map((_, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5">
                  {Array.from({ length: daysPerWeek }).map((_, dIdx) => (
                    <div
                      key={dIdx}
                      className={`w-3.5 h-3.5 rounded-sm ${getRandomIntensity(wIdx, dIdx)} transition-colors hover:scale-125`}
                      title={`Activity level for week ${wIdx + 1}, day ${dIdx + 1}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend and stats */}
          <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 gap-4">
            <div className="flex items-center space-x-4">
              <span className="flex items-center gap-1">
                <GitCommit className="w-3.5 h-3.5 text-primary" />
                Active Repositories
              </span>
              <span className="flex items-center gap-1">
                <GitPullRequest className="w-3.5 h-3.5 text-accent" />
                Vibe Coding Automation
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                Agentic Workflows
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              <span>Less</span>
              <div className="w-3 h-3 rounded-sm bg-slate-800" />
              <div className="w-3 h-3 rounded-sm bg-blue-900" />
              <div className="w-3 h-3 rounded-sm bg-blue-600" />
              <div className="w-3 h-3 rounded-sm bg-cyan-500" />
              <div className="w-3 h-3 rounded-sm bg-cyan-400" />
              <span>More</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
