import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBrain, FaCode, FaRocket } from 'react-icons/fa';

export default function About() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const cards = [
    {
      icon: <FaGraduationCap className="text-3xl text-accent-blue" />,
      title: 'Education',
      desc: 'MCA (AI & ML) Student at Shri Ramdeobaba University. Building a strong foundation in predictive models and intelligence systems.',
    },
    {
      icon: <FaCode className="text-3xl text-accent-purple" />,
      title: 'Backend Developer',
      desc: 'Passionate about engineering robust backends (Node.js) and responsive user interfaces (React, Tailwind CSS).',
    },
    {
      icon: <FaBrain className="text-3xl text-primary-pink" />,
      title: 'Problem Solving',
      desc: 'Strong analytical skills driven by intensive Data Structures & Algorithms training.'
    },
    {
      icon: <FaRocket className="text-3xl text-yellow-400" />,
      title: 'Career Goal',
      desc: 'Committed to delivering scalable software architectures, optimizing server efficiency, and continuously expanding system capabilities.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-darkBg/30">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary-purple/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold mb-4"
          >
            About <span className="text-gradient-blue-purple">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full"
          />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text Detail */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-slate-100">
              I am a Software Developer driven by problem-solving and efficiency.
            </h3>
            
            <p className="text-slate-400 leading-relaxed">
              Hello! I'm Chetan Khadse, currently pursuing my Master of Computer Applications (MCA) with a specialization in Artificial Intelligence and Machine Learning at Shri Ramdeobaba University. My core expertise is in creating scalable backend systems and responsive web applications.
            </p>

            <p className="text-slate-400 leading-relaxed">
              Equipped with deep analytical thinking and extensive DSA training, I focus on coding solutions that optimize performance. Whether it is a Java console architecture or a full-scale MERN system, I thrive on writing clean and maintainable code.
            </p>

            <div className="pt-4">
              <blockquote className="border-l-4 border-accent-purple pl-4 italic text-slate-400 text-sm">
                "Writing clean, self-documenting code is not a choice, it is a duty to the craft of engineering systems that last."
              </blockquote>
            </div>
          </motion.div>

          {/* Right Highlights Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                onMouseMove={handleMouseMove}
                className="glass-card glass-card-hover spotlight-card spotlight-border p-6 rounded-2xl flex flex-col justify-between"
              >
                <div className="mb-4 bg-slate-900/50 w-fit p-3.5 rounded-xl border border-slate-800">
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-200 mb-2">{card.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
