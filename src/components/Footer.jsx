import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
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
    <footer className="bg-[#070a12] border-t border-white/5 py-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo and short bio */}
        <div className="text-center md:text-left">
          <a
            href="#home"
            onClick={(e) => handleScrollClick(e, 'home')}
            className="text-xl font-extrabold tracking-wider text-gradient clickable inline-block mb-2"
          >
            CHETAN KHADSE
          </a>
          <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
            Software Development Engineer. Custom architectures, clean backend systems, responsive layouts.
          </p>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400 font-medium">
          <a
            href="#home"
            onClick={(e) => handleScrollClick(e, 'home')}
            className="hover:text-white transition-colors clickable"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => handleScrollClick(e, 'about')}
            className="hover:text-white transition-colors clickable"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={(e) => handleScrollClick(e, 'skills')}
            className="hover:text-white transition-colors clickable"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleScrollClick(e, 'projects')}
            className="hover:text-white transition-colors clickable"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScrollClick(e, 'contact')}
            className="hover:text-white transition-colors clickable"
          >
            Contact
          </a>
        </div>

        {/* Social and Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-4 text-xl">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors clickable"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors clickable"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="chetankhadse906@gmail.com"
              className="text-slate-400 hover:text-white transition-colors clickable"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
            <a
              href="https://leetcode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors clickable"
              aria-label="LeetCode"
            >
              <SiLeetcode />
            </a>
          </div>
          
          <div className="text-xs text-slate-600 font-mono">
            &copy; {currentYear} Chetan Khadse. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
