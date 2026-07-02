import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, User, Code, Briefcase, FileText, Award, BookOpen, Send, Moon, Sun, Github, Linkedin, Shield } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const CmdPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Command items configuration
  const items = [
    { id: 'home', title: 'Go to Home', category: 'Navigation', icon: Home, action: () => scrollToSection('home') },
    { id: 'about', title: 'Go to About Me', category: 'Navigation', icon: User, action: () => scrollToSection('about') },
    { id: 'skills', title: 'Go to Skills', category: 'Navigation', icon: Code, action: () => scrollToSection('skills') },
    { id: 'experience', title: 'Go to Experience', category: 'Navigation', icon: Briefcase, action: () => scrollToSection('intern-implant') },
    { id: 'projects', title: 'Go to Projects', category: 'Navigation', icon: Code, action: () => scrollToSection('projects') },
    { id: 'certificates', title: 'Go to Certificates', category: 'Navigation', icon: Award, action: () => scrollToSection('certifications') },
    { id: 'achievements', title: 'Go to Achievements', category: 'Navigation', icon: Award, action: () => scrollToSection('competitiveprogramming') },
    { id: 'blogs', title: 'Go to Blogs', category: 'Navigation', icon: BookOpen, action: () => scrollToSection('blogs') },
    { id: 'contact', title: 'Go to Contact Me', category: 'Navigation', icon: Send, action: () => scrollToSection('contact') },
    { id: 'theme', title: `Toggle ${darkMode ? 'Light' : 'Dark'} Mode`, category: 'Preferences', icon: darkMode ? Sun : Moon, action: () => toggleDarkMode() },
    { id: 'resume', title: 'Download Resume (CV)', category: 'Actions', icon: FileText, action: () => window.open('/api/resumes/download/active', '_blank') },
    { id: 'github', title: 'Open GitHub Profile', category: 'Links', icon: Github, action: () => window.open('https://github.com/Yashwani45', '_blank') },
    { id: 'linkedin', title: 'Open LinkedIn Profile', category: 'Links', icon: Linkedin, action: () => window.open('https://www.linkedin.com/in/yashwani-kushwaha-3942842a5', '_blank') },
    { id: 'admin', title: 'Go to Admin Dashboard', category: 'System', icon: Shield, action: () => navigate('/admin') },
  ];

  // Helper to scroll to section smoothly
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const fallbackEl = document.getElementById(id);
        if (fallbackEl) fallbackEl.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  // Toggle palette on Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle arrow keys and enter
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
          setIsOpen(false);
        }
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, query]);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
          {/* Overlay backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />

          {/* Palette container */}
          <motion.div
            ref={containerRef}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl relative z-10"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
          >
            {/* Search Input */}
            <div className="flex items-center border-b border-slate-200 dark:border-slate-800 px-4 py-3">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands or pages... (Ctrl + K to toggle)"
                className="w-full bg-transparent border-none text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-0 text-sm"
              />
              <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                ESC
              </span>
            </div>

            {/* Suggestions list */}
            <div className="max-h-[320px] overflow-y-auto py-2">
              {filteredItems.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-slate-400">
                  No commands found matching "{query}"
                </div>
              ) : (
                Object.entries(
                  filteredItems.reduce((acc, item) => {
                    if (!acc[item.category]) acc[item.category] = [];
                    acc[item.category].push(item);
                    return acc;
                  }, {})
                ).map(([category, catItems]) => (
                  <div key={category}>
                    <div className="px-4 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/20">
                      {category}
                    </div>
                    {catItems.map((item) => {
                      const absoluteIndex = filteredItems.indexOf(item);
                      const isSelected = absoluteIndex === selectedIndex;
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.id}
                          className={`flex items-center px-4 py-2.5 cursor-pointer text-sm transition-colors ${
                            isSelected
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`}
                          onClick={() => {
                            item.action();
                            setIsOpen(false);
                          }}
                          onMouseEnter={() => setSelectedIndex(absoluteIndex)}
                        >
                          <Icon className={`w-4 h-4 mr-3 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                          <span className="flex-1 font-medium">{item.title}</span>
                          {isSelected && (
                            <span className="text-[10px] opacity-75 font-semibold">ENTER</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer tips */}
            <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200 dark:border-slate-800 px-4 py-2 text-[10px] text-slate-400">
              <div>
                Use <kbd className="font-semibold bg-white dark:bg-slate-800 px-1 py-0.5 rounded shadow-sm border border-slate-200 dark:border-slate-700">↑↓</kbd> to navigate, <kbd className="font-semibold bg-white dark:bg-slate-800 px-1 py-0.5 rounded shadow-sm border border-slate-200 dark:border-slate-700">Enter</kbd> to select
              </div>
              <div>Press Ctrl + K anytime</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CmdPalette;
