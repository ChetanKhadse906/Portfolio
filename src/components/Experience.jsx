import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaAward } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces } from 'react-icons/si';
import { BiGitBranch } from 'react-icons/bi';
import { HiTrendingUp } from 'react-icons/hi';

const stats = [
  {
    value: '200+',
    label: 'DSA Problems Solved',
    desc: 'Across platforms including LeetCode, GeeksforGeeks, and HackerRank.',
    icon: <SiLeetcode className="text-3xl text-orange-400" />,
  },
  {
    value: '10+',
    label: 'Coding Contests',
    desc: 'Participated in regular Coding Contest.',
    icon: <SiCodeforces className="text-3xl text-blue-400" />,
  },
  {
    value: '50s',
    label: 'GitHub Commits',
    desc: 'Maintained active source contributions and project branches.',
    icon: <FaGithub className="text-3xl text-purple-400" />,
  },
];

const profiles = [
  {
    name: 'LeetCode',
    username: 'chetan_khadse',
    link: 'https://leetcode.com',
    color: 'hover:border-orange-500/40 hover:bg-orange-500/5',
    icon: <SiLeetcode className="text-4xl text-orange-400" />,
    badge: 'Solve Streaks',
  },
  {
    name: 'GitHub Contributions',
    username: 'chetan-khadse',
    link: 'https://github.com',
    color: 'hover:border-purple-500/40 hover:bg-purple-500/5',
    icon: <FaGithub className="text-4xl text-purple-400" />,
    badge: 'Active Commits',
  },
];

export default function Experience() {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-darkBg/30">
      {/* Decorative Blobs */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-primary-pink/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none"></div>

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
            Achievements & <span className="text-gradient-blue-purple">Profiles</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-accent-blue to-accent-purple mx-auto rounded-full"
          />
        </div>

        {/* Counter / Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onMouseMove={handleMouseMove}
              className="glass-card p-8 rounded-2xl border border-white/5 relative overflow-hidden group spotlight-card spotlight-border transition-all duration-300"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <FaAward className="text-8xl" />
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  {stat.icon}
                </div>
                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </h3>
                </div>
              </div>

              <h4 className="text-lg font-bold text-slate-200 mb-2">
                {stat.label}
              </h4>
              
              <p className="text-sm text-slate-400 leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Profiles Grid */}
        <h3 className="text-xl sm:text-2xl font-bold text-center text-slate-300 mb-8 flex items-center justify-center gap-2">
          <HiTrendingUp className="text-accent-purple" />
          Coding Profile Hubs
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile, index) => (
            <motion.a
              key={index}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onMouseMove={handleMouseMove}
              className={`glass-card p-6 rounded-2xl border border-white/5 spotlight-card spotlight-border flex items-center justify-between transition-all duration-300 clickable ${profile.color}`}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                  {profile.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-200">
                    {profile.name}
                  </h4>
                  <span className="text-xs font-mono text-slate-500">
                    @{profile.username}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold tracking-wider uppercase bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded-full mb-2">
                  {profile.badge}
                </span>
                <span className="text-xs text-accent-blue font-semibold hover:underline">
                  Visit Profile &rarr;
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
