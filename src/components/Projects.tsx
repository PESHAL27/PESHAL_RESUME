import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Sparkles, Clock, Code2, Layers, X, Bot, Eye, ScanFace, Stethoscope, MessageSquareHeart } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';

// Map icon for project category previews
const PROJECT_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'ai-chatbot': Bot,
  'object-detection': Eye,
  'face-recognition-attendance': ScanFace,
  'medical-image-classification': Stethoscope,
  'sentiment-analysis': MessageSquareHeart,
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-50/40 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-mono mb-4 border border-accent/20"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>AI Systems & Prototypes</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-space font-extrabold text-slate-900 dark:text-white tracking-tight mb-4"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-inter"
          >
            Innovative machine learning models, computer vision systems, and conversational AI engines under active creation.
          </motion.p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => {
            const IconComp = PROJECT_ICONS[project.id] || Bot;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 hover:border-primary/50 dark:hover:border-cyan-400/50 transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-xl"
              >
                {/* Project Graphic Image Header */}
                <div className={`h-48 w-full bg-gradient-to-br ${project.imageBgGradient} relative flex items-center justify-center p-6 border-b border-slate-200/60 dark:border-slate-800 overflow-hidden`}>
                  {/* Grid Lines Overlay */}
                  <div className="absolute inset-0 bg-cyber-grid dark:bg-cyber-grid opacity-30" />
                  
                  {/* Center Floating Visual Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 rounded-2xl bg-white/10 dark:bg-slate-900/60 backdrop-blur-md border border-white/20 dark:border-white/10 flex items-center justify-center shadow-2xl z-10 group-hover:border-cyan-400/50 transition-all"
                  >
                    <IconComp className="w-10 h-10 text-cyan-400 group-hover:text-white transition-colors" />
                  </motion.div>

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 backdrop-blur-md">
                      <Clock className="w-3 h-3 animate-pulse" />
                      <span>{project.status}</span>
                    </span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-slate-950/70 text-slate-300 border border-white/10 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-primary dark:text-cyan-400 font-semibold uppercase tracking-wider">
                      {project.subtitle}
                    </span>
                    <h3 className="text-xl font-space font-bold text-slate-900 dark:text-white mt-1 mb-2 group-hover:text-primary dark:group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-inter leading-relaxed line-clamp-3 mb-6">
                      {project.description}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Links */}
                  <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold font-mono flex items-center justify-center space-x-2 border border-slate-200 dark:border-slate-800 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 dark:bg-cyan-500/10 dark:hover:bg-cyan-500/20 text-primary dark:text-cyan-400 text-xs font-semibold font-mono flex items-center justify-center space-x-2 border border-primary/20 dark:border-cyan-500/30 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal for Project Detail / Live Demo status */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card max-w-lg w-full p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 relative shadow-2xl"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 rounded-2xl bg-primary/20 text-cyan-400">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-amber-400 font-semibold uppercase">{selectedProject.status}</span>
                    <h3 className="text-2xl font-space font-bold text-slate-900 dark:text-white">{selectedProject.title}</h3>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm mb-6 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 mb-6 font-mono text-xs text-slate-400 space-y-2">
                  <div className="text-cyan-400 font-bold flex items-center gap-2">
                    <Clock className="w-4 h-4 animate-spin text-amber-400" />
                    <span>Deployment Status: In Development</span>
                  </div>
                  <p className="text-slate-300">
                    This project is currently being trained and deployed by PESHAL L. The source repository is updated regularly on GitHub.
                  </p>
                </div>

                <div className="flex gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs font-mono flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository on GitHub</span>
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-3 rounded-xl bg-slate-800 text-slate-300 text-xs font-mono font-semibold"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
