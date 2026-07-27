import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code, FileCode, Terminal, Cpu, BrainCircuit, Sparkles, Database, Bot,
  Layers, Flame, Eye, Boxes, Table, Binary, Zap, Box, GitBranch, Github,
  Code2, BookOpen, Cloud, Server, CheckCircle2, RefreshCw
} from 'lucide-react';
import { SKILLS, Skill } from '../data/portfolioData';

// Map icon names to Lucide Icon components
const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  FileCode, Code, Terminal, Cpu, BrainCircuit, Sparkles, Database, Bot,
  Layers, Flame, Eye, Boxes, Table, Binary, Zap, Box, GitBranch, Github,
  Code2, BookOpen, Cloud, Server
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Programming' | 'AI' | 'Future Skills'>('All');

  const filteredSkills = activeTab === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-mono mb-4 border border-accent/20"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
          >
            Skills & <span className="text-gradient">Technologies</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-inter"
          >
            A comprehensive overview of my core programming languages, AI domains, and active learning technologies.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {(['All', 'Programming', 'AI', 'Future Skills'] as const).map((tab) => {
            const isActive = activeTab === tab;
            const count = tab === 'All' ? SKILLS.length : SKILLS.filter(s => s.category === tab).length;
            const label = tab === 'Future Skills' ? 'Learning & Future Skills' : tab === 'AI' ? 'AI & Data Science' : tab;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25 scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <span>{label}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated Skill Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const IconComponent = skill.iconName && ICON_MAP[skill.iconName] ? ICON_MAP[skill.iconName] : Code;
              
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="glass-card p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-primary/50 dark:hover:border-cyan-400/50 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Icon & Status Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-cyan-400 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                        <IconComponent className="w-5 h-5" />
                      </div>

                      {skill.isLearning ? (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                          <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                          <span>Learning</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          <span>Core</span>
                        </span>
                      )}
                    </div>

                    {/* Skill Title */}
                    <h3 className="font-space font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Level bar if present */}
                  {skill.level && (
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1">
                        <span>Proficiency</span>
                        <span className="font-bold text-primary dark:text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-primary to-accent"
                        />
                      </div>
                    </div>
                  )}

                  {!skill.level && (
                    <div className="mt-3 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                      <span>Category</span>
                      <span className="text-slate-500 font-semibold">{skill.category}</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
