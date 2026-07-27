import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, CheckCircle2, BookOpen } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const Timeline: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary dark:text-cyan-400 text-xs font-mono mb-4 border border-primary/20"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Milestone</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
          >
            Education <span className="text-gradient">Timeline</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-inter"
          >
            My formal engineering path and specialization in Artificial Intelligence & Machine Learning.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-primary/30 dark:border-cyan-500/30 ml-4 sm:ml-32 space-y-12 pb-4">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-8 sm:pl-10"
            >
              {/* Timeline Bullet Node Icon */}
              <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent p-[2px] shadow-lg shadow-primary/40">
                <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                </div>
              </div>

              {/* Time Label (Visible on Larger Screens to Left) */}
              <div className="hidden sm:block absolute -left-36 top-1 text-right w-28">
                <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary dark:text-cyan-400 border border-primary/20">
                  {edu.period}
                </span>
              </div>

              {/* Education Main Glass Card */}
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 shadow-xl">
                
                {/* Period pill for small screens */}
                <div className="sm:hidden mb-3">
                  <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary dark:text-cyan-400 border border-primary/20">
                    <Calendar className="w-3 h-3 inline mr-1" />
                    {edu.period}
                  </span>
                </div>

                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-space font-extrabold text-slate-900 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-sm font-semibold text-primary dark:text-cyan-400 mt-1">
                      {edu.degree} — {edu.specialization}
                    </p>
                  </div>

                  <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 font-mono text-xs font-bold flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    <span>CGPA: {edu.score}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-6">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span>{edu.location}</span>
                </div>

                {/* Highlights Bullet List */}
                <div className="space-y-2.5 pt-4 border-t border-slate-200/60 dark:border-slate-800">
                  {edu.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-inter">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
