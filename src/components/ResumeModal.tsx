import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle2, Award, GraduationCap, Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_ME, SKILLS, CERTIFICATIONS, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadPDF = () => {
    // Generate text/markdown downloadable resume blob
    const resumeText = `
================================================================================
                                PESHAL L
         Artificial Intelligence & Machine Learning Engineer
================================================================================
Location : ${PERSONAL_INFO.location}
Email    : ${PERSONAL_INFO.email}
Phone    : ${PERSONAL_INFO.phone}
LinkedIn : ${PERSONAL_INFO.linkedin}
GitHub   : ${PERSONAL_INFO.github}

--------------------------------------------------------------------------------
SUMMARY
--------------------------------------------------------------------------------
${PERSONAL_INFO.shortIntro}

--------------------------------------------------------------------------------
EDUCATION
--------------------------------------------------------------------------------
${ABOUT_ME.institution}
${ABOUT_ME.degree} - ${ABOUT_ME.specialization}
Batch: 2025 – 2029 | CGPA: ${ABOUT_ME.cgpa} / 10

--------------------------------------------------------------------------------
CORE SKILLS & DOMAINS
--------------------------------------------------------------------------------
• Programming: Python, Java, C
• Artificial Intelligence: Machine Learning, Deep Learning, Computer Vision, Agentic AI, LLMs
• Frameworks & Tools: TensorFlow, PyTorch, OpenCV, Scikit-Learn, Pandas, NumPy, FastAPI, Docker, Git

--------------------------------------------------------------------------------
CERTIFICATIONS
--------------------------------------------------------------------------------
${CERTIFICATIONS.map(c => `• ${c.title} — ${c.organization} (${c.completionDate})`).join('\n')}

--------------------------------------------------------------------------------
PROJECTS & INITIATIVES
--------------------------------------------------------------------------------
${PROJECTS.map(p => `• ${p.title} (${p.category}): ${p.description}`).join('\n')}

================================================================================
    `;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'PESHAL_L_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="glass-card max-w-3xl w-full my-8 p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 relative shadow-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-2xl bg-primary/10 text-primary dark:text-cyan-400">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-space font-bold">Curriculum Vitae</h2>
                <p className="text-xs font-mono text-slate-500">Official Candidate Briefing</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleDownloadPDF}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs font-mono flex items-center space-x-2 shadow-md hover:shadow-cyan-500/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Save Resume</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Document Content */}
          <div className="py-6 space-y-6 text-sm font-inter">
            {/* Header Info */}
            <div className="bg-slate-50 dark:bg-slate-950/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h1 className="text-2xl font-space font-bold text-primary dark:text-cyan-400">{PERSONAL_INFO.name}</h1>
              <p className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 mt-1">{PERSONAL_INFO.role}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-500">
                <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-accent" />{PERSONAL_INFO.email}</span>
                <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-accent" />{PERSONAL_INFO.phone}</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-accent" />{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* Profile Objective */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-primary dark:text-cyan-400 mb-2">Professional Summary</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {PERSONAL_INFO.shortIntro}
              </p>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-primary dark:text-cyan-400 mb-3 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" /> Education
              </h3>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between font-space font-bold text-slate-900 dark:text-white">
                  <span>{ABOUT_ME.institution}</span>
                  <span className="text-xs font-mono text-emerald-500 font-bold">CGPA: {ABOUT_ME.cgpa}</span>
                </div>
                <div className="text-xs text-primary dark:text-cyan-400 font-semibold mt-0.5">
                  {ABOUT_ME.degree} — {ABOUT_ME.specialization} (2025–2029)
                </div>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-primary dark:text-cyan-400 mb-3">Core Competencies</h3>
              <div className="flex flex-wrap gap-1.5">
                {SKILLS.map(s => (
                  <span key={s.name} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-primary dark:text-cyan-400 mb-3 flex items-center gap-1.5">
                <Award className="w-4 h-4" /> Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CERTIFICATIONS.map(c => (
                  <div key={c.title} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 text-xs">
                    <div className="font-bold text-slate-900 dark:text-white">{c.title}</div>
                    <div className="text-[11px] font-mono text-slate-400">{c.organization} ({c.completionDate})</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              onClick={handleDownloadPDF}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs font-mono flex items-center space-x-2 shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>Download Text Resume</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
