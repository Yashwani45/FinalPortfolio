import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { FileText, Send, ArrowRight, Github, Linkedin, Mail, Instagram, Award } from 'lucide-react';

const Hero = () => {
  const { settings, loading } = useSettings();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    "Software Engineer",
    "Full Stack MERN Developer",
    "Java Developer",
    "Problem Solver",
    "Open Source Enthusiast"
  ];

  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delayBetweenRoles = 2000;

  // Typing Effect Loop
  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    if (!isDeleting) {
      // Typing state
      if (displayText.length < currentFullText.length) {
        timer = setTimeout(() => {
          setDisplayText(currentFullText.substring(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Pause before deleting
        timer = setTimeout(() => setIsDeleting(true), delayBetweenRoles);
      }
    } else {
      // Deleting state
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentFullText.substring(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const socialLinks = settings?.socialLinks || {};
  const homepage = settings?.homepage || {};

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Information & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Welcome Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <Award className="w-3.5 h-3.5" />
            Welcome to my portfolio
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-800 dark:text-white"
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {homepage.heroTitle ? homepage.heroTitle.replace("Hi, I'm ", "") : "Yashwani Kushwaha"}
            </span>
          </motion.h1>

          {/* Dynamic typing roles subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-2xl font-bold text-slate-600 dark:text-slate-300 mt-4 min-h-[36px]"
          >
            I'm a <span className="text-indigo-500 border-r-2 border-indigo-500 pr-1 animate-pulse">{displayText}</span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mt-6 leading-relaxed"
          >
            {homepage.aboutMeText || "A passionate and creative Computer Science Engineering student preparing for placements, internships, and freelance opportunities. Experienced in designing scalable database architectures and clean user interfaces."}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-10 w-full"
          >
            <a
              href="/api/resumes/download/active"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:opacity-95 shadow-lg shadow-indigo-600/25 dark:shadow-indigo-600/10 transition-all text-sm cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
            
            <button
              onClick={() => handleScrollTo('projects')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all text-sm"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => handleScrollTo('contact')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 font-semibold hover:bg-indigo-500 hover:text-white transition-all text-sm"
            >
              <Send className="w-4 h-4" />
              Hire Me
            </button>
          </motion.div>

          {/* Social Profiles Grid */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center gap-3.5 mt-10"
          >
            {socialLinks.github && (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 bg-white/50 dark:bg-slate-900/50 hover:scale-115 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 bg-white/50 dark:bg-slate-900/50 hover:scale-115 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {socialLinks.leetcode && (
              <a
                href={socialLinks.leetcode}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 bg-white/50 dark:bg-slate-900/50 hover:scale-115 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg"
                  alt="LeetCode"
                  className="w-4 h-4 dark:invert opacity-75 hover:opacity-100"
                />
              </a>
            )}
            {socialLinks.codechef && (
              <a
                href={socialLinks.codechef}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 bg-white/50 dark:bg-slate-900/50 hover:scale-115 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/codechef.svg"
                  alt="CodeChef"
                  className="w-4 h-4 dark:invert opacity-75 hover:opacity-100"
                />
              </a>
            )}
            {socialLinks.email && (
              <a
                href={`mailto:${socialLinks.email}`}
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 bg-white/50 dark:bg-slate-900/50 hover:scale-115 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 bg-white/50 dark:bg-slate-900/50 hover:scale-115 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
          </motion.div>
        </div>

        {/* Right Column: Profile Picture Visual */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Background glowing gradients */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-2xl blur-[32px] opacity-30 dark:opacity-40 animate-pulse-slow" />
            
            {/* Image frame */}
            <div className="relative glass-card p-3 rounded-2xl border border-white/20 dark:border-slate-800/80 shadow-2xl flex items-center justify-center max-w-[280px] sm:max-w-[340px]">
              <img
                src={homepage.profileImage || '/assets/profile.jpeg'}
                alt="Yashwani Kushwaha"
                className="rounded-xl w-full object-cover aspect-square hover:scale-[1.02] transition-transform duration-300 pointer-events-auto"
                onError={(e) => {
                  // Fallback if image path does not exist
                  e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400';
                }}
              />
            </div>

            {/* Quick CGPA / Badge float */}
            <motion.div
              className="absolute -bottom-6 -right-6 glass-card px-4 py-2.5 rounded-xl border border-white/10 flex items-center gap-2 shadow-lg"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <div className="text-[11px] font-bold text-slate-800 dark:text-white">
                CGPA: <span className="text-indigo-500 text-sm font-black">{homepage.cgpa || "8.56"}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
