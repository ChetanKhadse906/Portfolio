import React from 'react';
import { motion } from 'framer-motion';
import {
  FaJava,
  FaJs,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa';
import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const skillsData = [
  {
    category: 'Programming',
    skills: [
      { name: 'Java', icon: <FaJava className="text-orange-500" /> },
      { name: 'JavaScript', icon: <FaJs className="text-yellow-400" /> },
      { name: 'Python', icon: <FaPython className="text-blue-400" /> },
    ],
  },
  {
    category: 'Frontend Development',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 className="text-orange-600" /> },
      { name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
    ],
  },
  {
    category: 'Backend Development',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs className="text-green-500" /> },
      { name: 'Express.js', icon: <SiExpress className="text-slate-400" /> },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
      { name: 'MySQL', icon: <SiMysql className="text-sky-600" /> },
    ],
  },
  {
    category: 'Developer Tools',
    skills: [
      { name: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
      { name: 'GitHub', icon: <FaGithub className="text-white" /> },
      { name: 'VS Code', icon: <VscVscode className="text-sky-500" /> },
      { name: 'Postman', icon: <SiPostman className="text-orange-500" /> },
    ],
  },
];

export default function Skills() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-purple/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>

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
            My <span className="text-gradient-blue-purple">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full"
          />
        </div>

        {/* Skills Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillsData.map((categoryObj, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onMouseMove={handleMouseMove}
              className={`glass-card p-6 rounded-2xl border border-white/5 spotlight-card spotlight-border transition-all duration-300 ${
                index === 3 || index === 4 ? 'lg:col-span-1 md:col-span-2 lg:md:col-span-1' : ''
              }`}
            >
              <h3 className="text-xl font-bold text-slate-100 mb-6 pb-2 border-b border-white/10 flex items-center justify-between">
                <span>{categoryObj.category}</span>
                <span className="text-xs text-accent-blue bg-accent-blue/10 px-2 py-0.5 rounded-full">
                  {categoryObj.skills.length} Items
                </span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {categoryObj.skills.map((skill, sIndex) => (
                  <motion.div
                    key={sIndex}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700/80 transition-colors"
                  >
                    <div className="text-2xl flex-shrink-0">
                      {skill.icon}
                    </div>
                    <span className="text-sm font-semibold text-slate-300">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
