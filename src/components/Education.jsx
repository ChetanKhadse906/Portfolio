import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';
import { ImLocation } from 'react-icons/im';

const educationData = [
  {
    Ddegree: 'Master of Computer Applications (MCA)',
    specialization: 'Artificial Intelligence & Machine Learning',
    college: 'Shri Ramdeobaba University (RBU)',
    location: 'Nagpur, Maharashtra',
    period: '2025 - 2027',
    status: 'Currently Pursuing',
    details: [
      'Specialized coursework in Predictive Models, Neural Networks, and Advanced Machine Learning algorithms.',
      'Active researcher in database backend design and web server optimization.',
      'Participated in university coding leagues and tech symposia.',
    ],
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    specialization: 'Computer Applications',
    institution: 'Shri Ramdeobaba College',
    location: 'Nagpur, Maharashtra',
    period: '2020 - 2023',
    status: 'Graduated',
    details: [
      'Gained deep foundational knowledge in Object-Oriented Programming (Java), Data Structures, and Database Management.',
      'Completed  group projects, including Medicine Pill Tracker and Fake News Detector.',
    ],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-darkBg">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary-purple/5 rounded-full filter blur-3xl pointer-events-none"></div>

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
            My <span className="text-gradient-blue-purple">Education</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="relative timeline-line">
          {educationData.map((edu, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className="mb-12 flex flex-col md:flex-row items-center justify-between w-full relative"
              >
                {/* Timeline Circle Marker */}
                <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-slate-900 border-4 border-accent-blue flex items-center justify-center z-10">
                  <FaGraduationCap className="text-accent-blue text-xs" />
                </div>

                {/* Left side space placeholder (Desktop only) */}
                <div className={`hidden md:block w-[45%] ${isEven ? 'order-1' : 'order-2'}`} />

                {/* Main Education Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.7 }}
                  className={`w-full md:w-[45%] glass-card p-6 sm:p-8 rounded-2xl border border-white/5 relative z-10 ${isEven ? 'order-2 md:order-1' : 'order-1 md:order-2'
                    } pl-12 md:pl-8`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-accent-purple/10 border border-accent-purple/30 text-accent-purple">
                      {edu.period}
                    </span>
                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md ${edu.status === 'Currently Pursuing' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-slate-700/20 text-slate-400 border border-slate-700/30'
                      }`}>
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white mb-1">
                    {edu.degree}
                  </h3>

                  <h4 className="text-md font-semibold text-accent-blue mb-4">
                    {edu.specialization}
                  </h4>

                  <div className="flex flex-col gap-1 text-sm text-slate-400 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">Institution:</span>
                      <span className="text-slate-300 font-semibold">{edu.institution}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ImLocation className="text-slate-500" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 border-t border-white/5 pt-4">
                    {edu.details.map((detail, idx) => (
                      <li key={idx} className="text-sm text-slate-400 leading-relaxed flex items-start gap-2">
                        <span className="text-accent-purple mt-1.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
