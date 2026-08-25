import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: 'Story', num: '01', href: '#about', id: 'about' },
    { name: 'Journey', num: '02', href: '#intern-implant', id: 'intern-implant' },
    { name: 'Skills', num: '03', href: '#skills', id: 'skills' },
    { name: 'Work', num: '04', href: '#projects', id: 'projects' },
    { name: 'Certificates', num: '05', href: '#certifications', id: 'certifications' },
    { name: 'Contact', num: '06', href: '#contact', id: 'contact' },
  ];

  // Handle scroll trigger
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      if (location.pathname === '/') {
        const sections = navLinks
          .map(link => ({ id: link.id, el: document.getElementById(link.id) }))
          .filter(item => item.el !== null);

        // Sort sections by their actual offsetTop to handle arbitrary DOM rendering order
        sections.sort((a, b) => a.el.offsetTop - b.el.offsetTop);

        const scrollPosition = window.scrollY + 200;

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = sections[i];
          if (scrollPosition >= section.el.offsetTop) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 pt-5 pb-3 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center pointer-events-auto">
        
        {/* Brand Logo with Avatar Circle */}
        <a 
          href="#home" 
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex items-center gap-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 py-1.5 px-3 rounded-full shadow-lg cursor-pointer hover:border-orange-500/50 transition-all focus:outline-none"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border border-orange-500/30 flex-shrink-0">
            <img 
              src="/assets/profile.jpeg" 
              alt="Yashwani" 
              className="w-full h-full object-cover"
              onError={(e) => {
                if (e.target.src.includes('/assets/profile.jpeg')) {
                  e.target.src = '/profile.jpeg';
                } else {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100';
                }
              }}
            />
          </div>
          <span className="text-sm font-black tracking-tight text-slate-900 dark:text-white">
            Yashwani's Portfolio
          </span>
        </a>

        {/* Floating Glass Pill Nav Bar */}
        <nav className="hidden md:flex items-center gap-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl px-4 py-2 rounded-full border border-slate-200/80 dark:border-slate-800 shadow-xl">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 focus:outline-none ${
                  isActive
                    ? 'text-orange-600 dark:text-orange-400 bg-orange-500/10 border border-orange-500/30 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <span className="text-[10px] text-orange-500 font-mono font-bold">{link.num}</span>
                )}
                <span>{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Controls (Theme Switcher & Mobile Drawer Trigger) */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors cursor-pointer shadow-lg focus:outline-none"
            title="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-orange-500" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors cursor-pointer shadow-lg focus:outline-none"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden max-w-sm mx-auto mt-3 px-4 pointer-events-auto"
          >
            <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200/80 dark:border-slate-800 rounded-3xl p-4 shadow-2xl space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    activeSection === link.id
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-[10px] font-mono opacity-80">{link.num}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
