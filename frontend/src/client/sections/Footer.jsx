import React, { useState, useEffect } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Instagram, Sparkles } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const Footer = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const { settings } = useSettings();
  const socialLinks = settings?.socialLinks || {};

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#fafbff] dark:bg-[#04060d] border-t border-slate-200/80 dark:border-slate-800/80 py-12 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand logo & Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-lg bg-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-500/30">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-base font-black tracking-tight text-slate-900 dark:text-white">
              Yashwani Kushwaha<span className="text-orange-500">.</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Developed by Yashwani Kushwaha Copyright &copy; {new Date().getFullYear()}.
          </p>
        </div>

        {/* Social Icons Dock */}
        <div className="flex items-center gap-3">
          {socialLinks.github && (
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 hover:border-orange-500/40 transition-all shadow-md"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {socialLinks.linkedin && (
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 hover:border-orange-500/40 transition-all shadow-md"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          {socialLinks.email && (
            <a
              href={`mailto:${socialLinks.email}`}
              className="w-9 h-9 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 hover:border-orange-500/40 transition-all shadow-md"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 hover:border-orange-500/40 transition-all shadow-md"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30 hover:scale-110 transition-all z-40 cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
