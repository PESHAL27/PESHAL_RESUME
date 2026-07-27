import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Send, Sparkles, Brain, Cpu, Terminal, ShieldCheck, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    const currentSub = PERSONAL_INFO.heroSubtitles[subtitleIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentSub.substring(0, displayText.length + 1));
        if (displayText.length === currentSub.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentSub.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setSubtitleIndex((prev) => (prev + 1) % PERSONAL_INFO.heroSubtitles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, subtitleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 dark:bg-primary/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-accent/20 dark:bg-accent/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Main Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/30 text-primary dark:text-cyan-400 text-xs font-mono mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span>Available for AI Research & Projects</span>
            </motion.div>

            {/* Main Greeting Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-space font-extrabold tracking-tight leading-none text-slate-900 dark:text-white mb-4"
            >
              Hi, I'm{' '}
              <span className="text-gradient hover:brightness-125 transition-all">
                {PERSONAL_INFO.name}
              </span>
            </motion.h1>

            {/* Subtitle Typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="h-12 flex items-center justify-center lg:justify-start mb-6 text-xl sm:text-2xl lg:text-3xl font-space font-semibold text-slate-700 dark:text-slate-200"
            >
              <span className="text-accent dark:text-cyan-400 mr-2">&lt;</span>
              <span className="font-mono text-primary dark:text-accent font-bold">
                {displayText}
              </span>
              <span className="animate-pulse text-accent ml-1">|</span>
              <span className="text-accent dark:text-cyan-400 ml-2">/&gt;</span>
            </motion.div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-8 font-inter"
            >
              {PERSONAL_INFO.shortIntro}
            </motion.p>

            {/* Location Tag */}
            <div className="flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-8 bg-slate-100 dark:bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              {/* Resume Button */}
              <button
                onClick={onOpenResume}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-blue-700 hover:to-cyan-600 text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-cyan-500/35 transition-all duration-300 flex items-center space-x-2.5 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              {/* View Projects Button */}
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 font-semibold text-sm transition-all duration-300 flex items-center space-x-2 transform hover:-translate-y-0.5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-primary dark:text-cyan-400" />
              </a>

              {/* Contact Me Button */}
              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl bg-transparent border border-primary/40 dark:border-cyan-500/40 text-primary dark:text-cyan-400 hover:bg-primary/10 dark:hover:bg-cyan-500/10 font-semibold text-sm transition-all duration-300 flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Hero Graphic Card with Glassmorphism & AI Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Floating Decorative AI Badge 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-6 z-20 glass-card px-4 py-2.5 rounded-2xl flex items-center space-x-3 shadow-xl border border-white/10"
              >
                <div className="p-2 rounded-xl bg-primary/20 text-primary dark:text-cyan-400">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400">Specialization</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">Deep Learning</div>
                </div>
              </motion.div>

              {/* Floating Decorative AI Badge 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-6 -right-6 z-20 glass-card px-4 py-2.5 rounded-2xl flex items-center space-x-3 shadow-xl border border-white/10"
              >
                <div className="p-2 rounded-xl bg-accent/20 text-accent">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-400">Education</div>
                  <div className="text-xs font-bold text-slate-800 dark:text-white">B.E. CSE (AI & ML)</div>
                </div>
              </motion.div>

              {/* Core Glass Visual Card */}
              <div className="glass-card p-7 rounded-3xl relative overflow-hidden group border border-slate-200/80 dark:border-white/10 shadow-2xl">
                {/* Glowing Corner Accents */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-accent/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                <div className="absolute -bottom-12 -left-12 w-28 h-28 bg-primary/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

                {/* Header terminal mock */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200/60 dark:border-slate-800">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-accent" />
                    peshal_core_v2.6.py
                  </span>
                </div>

                {/* Simulated Neural Network Architecture Terminal */}
                <div className="font-mono text-xs space-y-2.5 text-slate-700 dark:text-slate-300">
                  <div className="text-emerald-500 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>[Neural Engine Ready]</span>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    <span className="text-primary dark:text-cyan-400">class</span> <span className="text-amber-500 dark:text-amber-300">AIEngineer</span>:
                  </div>
                  <div className="pl-4 border-l-2 border-primary/30 space-y-1 text-[11px]">
                    <div>name = <span className="text-emerald-600 dark:text-emerald-300">"PESHAL L"</span></div>
                    <div>institution = <span className="text-emerald-600 dark:text-emerald-300">"Sathyabama Institute"</span></div>
                    <div>degree = <span className="text-emerald-600 dark:text-emerald-300">"B.E. CSE (AI & ML)"</span></div>
                    <div>cgpa = <span className="text-accent font-bold">8.2</span></div>
                    <div>skills = [<span className="text-cyan-600 dark:text-cyan-300">"Python"</span>, <span className="text-cyan-600 dark:text-cyan-300">"Agentic AI"</span>, <span className="text-cyan-600 dark:text-cyan-300">"PyTorch"</span>]</div>
                    <div>status = <span className="text-amber-500">"Building Intelligent Systems"</span></div>
                  </div>
                  <div className="pt-2 text-slate-400 text-[10px]">
                    &gt; Executing neural model pipeline... 100% complete.
                  </div>
                </div>

                {/* Footer badge inside card */}
                <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
                    Agentic Workflow
                  </span>
                  <span className="text-emerald-500 dark:text-emerald-400 font-semibold">Active & Online</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
