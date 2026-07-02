import React, { useState, useEffect } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Instagram } from 'lucide-react';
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
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900/60 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo and copyright */}
        <div className="text-center md:text-left">
          <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
            Yashwani Kushwaha
          </span>
          <p className="text-[11px] text-slate-400 mt-2 font-medium">
            Copyright &copy; {new Date().getFullYear()} || All Rights Reserved.
          </p>
        </div>

        {/* Social Icons row */}
        <div className="flex items-center gap-4">
          {socialLinks.github && (
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-indigo-500 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {socialLinks.linkedin && (
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-indigo-500 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
          {socialLinks.email && (
            <a
              href={`mailto:${socialLinks.email}`}
              className="text-slate-400 hover:text-indigo-500 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-indigo-500 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Floating scroll to top button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/30 transition-all z-40 cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
