import React from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { ArrowRight, Download, ArrowDown } from 'lucide-react';

const Hero = () => {
  const { settings } = useSettings();
  const homepage = settings?.homepage || {};

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-20 relative overflow-hidden bg-[#fafbff] dark:bg-[#060913] transition-colors duration-300">
      
      {/* Perspective Orange Grid Lines Background on the Right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full lg:w-1/2 h-full opacity-20 dark:opacity-30 pointer-events-none -z-10 flex items-center justify-center">
        <div 
          className="w-full h-[500px]"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(249, 115, 22, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(249, 115, 22, 0.3) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
            transform: 'perspective(600px) rotateX(25deg)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Big Brand Name & Dashed Tagline Box */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          
          {/* Big Bold Headline with Orange Dot */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 dark:text-white leading-none font-sans"
          >
            Yashwani<span className="text-orange-500 inline-block drop-shadow-md">.</span>
          </motion.h1>

          {/* Dashed Border Box with Orange Pill Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mt-8 p-6 sm:p-8 rounded-2xl border-2 border-dashed border-orange-500/40 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md max-w-xl"
          >
            {/* Corner Markers */}
            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-orange-500 rounded-sm" />
            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-orange-500 rounded-sm" />
            <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-orange-500 rounded-sm" />
            <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-orange-500 rounded-sm" />

            {/* Orange Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-orange-500 text-white text-[11px] font-black uppercase tracking-wider mb-4 shadow-md shadow-orange-500/20">
              <span>• WEB PRODUCT DEVELOPER</span>
            </div>

            {/* Tagline Statement */}
            <p className="text-lg sm:text-2xl font-bold text-slate-800 dark:text-slate-200 leading-snug tracking-tight">
              {homepage.aboutMeText || "I build web products where product judgment, interface craft, and reliable engineering move together."}
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-orange-500/30 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <span>View Product Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => handleScrollTo('contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl border border-slate-300 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-800 dark:text-slate-200 font-bold text-xs uppercase tracking-wider hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer shadow-md"
            >
              <span>Start a Project Conversation</span>
            </button>
          </motion.div>

        </div>

        {/* Right Column: Portrait Photo with Orange Card & User Overlay Tag */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Orange Warm Background Card */}
            <div className="relative p-3 bg-gradient-to-tr from-orange-500 via-orange-600 to-amber-500 rounded-[36px] shadow-2xl max-w-[280px] sm:max-w-[340px] overflow-hidden group">
              <img
                src={homepage.profileImage || '/assets/profile.jpeg'}
                alt="Yashwani Kushwaha"
                className="rounded-[28px] w-full object-cover aspect-[4/5] mix-blend-normal group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  if (e.target.src.includes('/assets/profile.jpeg')) {
                    e.target.src = '/profile.jpeg';
                  } else {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400';
                  }
                }}
              />

              {/* Bottom Right Floating Profile Tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-xl p-2.5 rounded-2xl border border-slate-800 flex items-center justify-between shadow-2xl">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-orange-500/50 flex-shrink-0">
                    <img 
                      src={homepage.profileImage || '/assets/profile.jpeg'} 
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
                  <div>
                    <div className="text-[11px] font-extrabold text-white">@yashwani45</div>
                    <div className="text-[9px] font-semibold text-slate-400">Web Developer</div>
                  </div>
                </div>

                <a
                  href="/api/resumes/download/active"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-[10px] flex items-center gap-1.5 shadow-md shadow-orange-500/20 cursor-pointer"
                  title="Download Resume"
                >
                  <Download className="w-3 h-3" />
                  Resume
                </a>
              </div>
            </div>

          </motion.div>
        </div>

      </div>

      {/* Bottom Scroll Down Animated Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer"
        onClick={() => handleScrollTo('about')}
      >
        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">SCROLL</span>
        <div className="w-0.5 h-6 bg-dashed border-l border-dashed border-orange-500/60 flex items-end justify-center">
          <ArrowDown className="w-3 h-3 text-orange-500 translate-y-1.5" />
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;
