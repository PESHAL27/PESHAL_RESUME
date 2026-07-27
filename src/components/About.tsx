import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Brain, Target, Sparkles, CheckCircle2, BookOpen, Code2 } from 'lucide-react';
import { ABOUT_ME, PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const stats = [
    { label: 'Academic CGPA', value: ABOUT_ME.cgpa, suffix: ' / 10', icon: Award, color: 'from-blue-600 to-cyan-500' },
    { label: 'Degree Batch', value: '2025–2029', suffix: '', icon: GraduationCap, color: 'from-cyan-500 to-teal-500' },
    { label: 'Certifications', value: '5+', suffix: ' Earned', icon: CheckCircle2, color: 'from-indigo-600 to-purple-600' },
    { label: 'Focus Domain', value: 'AI & ML', suffix: ' Systems', icon: Brain, color: 'from-purple-600 to-pink-500' },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary dark:text-cyan-400 text-xs font-mono mb-4 border border-primary/20"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>Discover My Background</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-inter leading-relaxed"
          >
            Driven by curiosity in neural architectures, computer vision, and autonomous agent systems to shape the next era of machine intelligence.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${stat.color} p-[1px] mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[11px] flex items-center justify-center">
                    <IconComp className="w-6 h-6 text-primary dark:text-cyan-400" />
                  </div>
                </div>
                <div className="font-space font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white flex items-baseline">
                  {stat.value}
                  <span className="text-xs font-mono font-normal text-slate-500 ml-1">{stat.suffix}</span>
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 font-inter">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 glass-card p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 relative overflow-hidden"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-cyan-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-primary dark:text-cyan-400 uppercase tracking-widest">Academic Pursuits</span>
                <h3 className="text-xl font-space font-bold text-slate-900 dark:text-white">Currently Pursuing</h3>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/80">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-accent/10 text-accent font-semibold">
                    {ABOUT_ME.degree}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    CGPA {ABOUT_ME.cgpa}
                  </span>
                </div>

                <h4 className="text-lg font-space font-bold text-slate-900 dark:text-white mt-1">
                  {ABOUT_ME.department}
                </h4>
                <p className="text-sm font-semibold text-primary dark:text-cyan-400 mt-0.5">
                  Specialization: {ABOUT_ME.specialization}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5 font-medium">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    {ABOUT_ME.institution}
                  </span>
                </div>
              </div>

              <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-2">
                <p className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>Enthusiastic CS student dedicated to developing computational intelligence solutions.</span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>Focused on practical machine learning pipelines, deep neural models, and AI automation tools.</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interests Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 glass-card p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-2xl bg-accent/10 text-accent">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-accent uppercase tracking-widest">Core Technical Focus</span>
                <h3 className="text-xl font-space font-bold text-slate-900 dark:text-white">Fields of Interest</h3>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {ABOUT_ME.interests.map((interest, idx) => (
                <motion.div
                  key={interest}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-3.5 rounded-xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-accent/40 hover:bg-slate-200/50 dark:hover:bg-slate-800/60 transition-all duration-200 flex items-center space-x-2.5 group"
                >
                  <Code2 className="w-4 h-4 text-primary dark:text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 font-inter">
                    {interest}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
