import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, CheckCircle, ExternalLink, Sparkles, Building2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary dark:text-cyan-400 text-xs font-mono mb-4 border border-primary/20"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Verified Knowledge & Credentials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
          >
            Professional <span className="text-gradient">Certifications</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-inter"
          >
            Specialized certifications covering Deep Vision, Agentic AI, Workflow Automation, and AI-assisted Development.
          </motion.p>
        </div>

        {/* Certification Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 hover:border-primary/50 dark:hover:border-cyan-400/50 transition-all duration-300 relative group flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-cyan-500/10"
            >
              {/* Background gradient accent glow on hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform duration-500" />

              <div>
                {/* Top Badge & Organization */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent p-[1px] shadow-sm">
                      <div className="w-full h-full bg-slate-950 dark:bg-slate-900 rounded-[11px] flex items-center justify-center">
                        <Award className="w-4 h-4 text-cyan-400" />
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-primary" />
                      {cert.organization}
                    </span>
                  </div>

                  <span className="inline-flex items-center space-x-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    <Calendar className="w-3 h-3 text-accent" />
                    <span>{cert.completionDate}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-space font-bold text-lg text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors mb-3 leading-snug">
                  {cert.title}
                </h3>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-500 font-semibold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Verified Completion
                </span>
                <span className="text-slate-400 group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors flex items-center gap-1">
                  Details <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
