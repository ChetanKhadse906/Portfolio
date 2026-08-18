import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces } from 'react-icons/si';
import { HiArrowNarrowRight, HiDownload } from 'react-icons/hi';
import profileImg from '../assets/chetan.jpg';

const roles = [
  'Software Developer',
  'MERN Stack Developer',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = roles[roleIndex];
    
    const tick = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText((prev) => fullText.substring(0, prev.length + 1));
        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
        } else {
          timer = setTimeout(tick, 100);
        }
      } else {
        // Deleting
        setCurrentText((prev) => fullText.substring(0, prev.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        } else {
          timer = setTimeout(tick, 50);
        }
      }
    };

    timer = setTimeout(tick, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // Smooth scroll to contact
  const scrollToContact = (e) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary-blue/20 rounded-full filter blur-3xl animate-blob"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary-purple/20 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-primary-pink/10 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>

      {/* Grid background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 w-full">
        {/* Left Content Column */}
        <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Intro Tag */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/5 text-accent-blue text-sm font-semibold tracking-wider uppercase mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse"></span>
            Available for Opportunities
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4"
          >
            Hi, I'm <span className="text-gradient">Chetan Khadse</span>
          </motion.h1>

          {/* Subtitle / Typing Animation */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-300 mb-8 min-h-[40px] flex items-center justify-center lg:justify-start"
          >
            <span>I'm a&nbsp;</span>
            <span className="text-accent-blue font-bold border-r-2 border-accent-blue/80 pr-1 animate-pulse">
              {currentText}
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed mb-10"
          >
            I am a passionate software developer specializing in high-performance Java applications 
            and full-stack MERN web environments. Grounded in robust problem solving, 
            I engineer elegant and clean system architectures.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12 w-full"
          >
            <a
              href="#contact"
              onClick={scrollToContact}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary-blue to-primary-purple text-white font-semibold shadow-lg hover:shadow-primary-blue/20 hover:scale-105 active:scale-95 transition-all duration-200 clickable group"
            >
              Contact Me
              <HiArrowNarrowRight className="text-xl group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="/resume.pdf"
              download="Chetan_Khadse_Resume.pdf"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 clickable"
            >
              <HiDownload className="text-xl" />
              Download Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="flex justify-center lg:justify-start items-center gap-6"
          >
            {[
              { icon: <FaGithub />, link: 'https://github.com', label: 'GitHub' },
              { icon: <FaLinkedin />, link: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: <SiLeetcode />, link: 'https://leetcode.com', label: 'LeetCode' },
              { icon: <SiCodeforces />, link: 'https://codeforces.com', label: 'Codeforces' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-2xl text-slate-400 hover:text-white bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 hover:border-accent-blue/30 transition-all duration-300 clickable relative group"
                aria-label={social.label}
              >
                {social.icon}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-slate-200 text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-slate-700 whitespace-nowrap">
                  {social.label}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Profile Image Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative flex items-center justify-center flex-shrink-0"
        >
          {/* Animated Glowing border rings */}
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue to-accent-purple rounded-3xl blur-xl opacity-30 animate-pulse-slow"></div>
          
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[320px] lg:h-[400px] rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl glass-card flex items-center justify-center group hover:border-accent-blue/30 transition-all duration-500">
            <img
              src={profileImg}
              alt="Chetan Khadse"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            {/* Subtle Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-darkBg/60 via-transparent to-transparent opacity-80"></div>
          </div>
        </motion.div>
      </div>

      {/* Floating indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <span className="text-xs text-slate-500 uppercase tracking-widest mb-1.5">Scroll Down</span>
        <div className="w-[18px] h-[32px] border-2 border-slate-600 rounded-full flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1 h-2 bg-accent-blue rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
