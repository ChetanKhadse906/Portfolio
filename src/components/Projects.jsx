import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Medicine Pill Tracker',
    category: 'Java Application',
    desc: 'A robust terminal application enabling users to schedule pill dosages, set repeat cycles, verify remaining stock, and generate daily adherence logs.',
    tech: ['Java', 'OOP', 'File IO', 'JSON Parsing'],
    gradient: 'from-orange-500/20 to-amber-600/30 border-orange-500/30',
    techTagColor: 'text-orange-400 bg-orange-500/10',
  },
  {
    title: 'Fake News Detection Platform',
    category: 'Machine Learning & Web',
    desc: 'An end-to-end credibility analysis app utilizing Natural Language Processing (NLP) models to predict text trustworthiness with real-time feedback dashboards.',
    tech: ['React.js', 'Python', 'Flask', 'MySQL', 'Scikit-Learn'],
    gradient: 'from-blue-500/20 to-indigo-600/30 border-blue-500/30',
    techTagColor: 'text-blue-400 bg-blue-500/10',
  },
];

export default function Projects() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-darkBg/20">
      {/* Background blobs */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-accent-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent-purple/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold mb-4"
          >
            Featured <span className="text-gradient-blue-purple">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
              onMouseMove={handleMouseMove}
              className="glass-card flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 spotlight-card spotlight-border group hover:border-accent-blue/30 transition-all duration-300"
            >
              {/* Graphic Banner Representation */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center p-6 border-b overflow-hidden`}>
                <div className="absolute inset-0 bg-black/40 mix-blend-overlay"></div>
                
                {/* Tech logo background watermarks */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl font-black text-white/5 select-none pointer-events-none uppercase tracking-wider">
                  {project.tech[0]}
                </div>
                
                <div className="text-center z-10">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-slate-300 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                    {project.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white mt-3 group-hover:scale-105 transition-transform duration-300">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {project.desc}
                  </p>
                  
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-md border border-white/5 ${project.techTagColor}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-all text-sm font-semibold clickable"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                  
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-primary-blue/80 to-primary-purple/80 hover:from-primary-blue hover:to-primary-purple text-white transition-all text-sm font-semibold clickable shadow-md hover:shadow-primary-blue/10"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
