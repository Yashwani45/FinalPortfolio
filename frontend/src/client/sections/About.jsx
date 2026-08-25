import React from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const About = () => {
  const { settings } = useSettings();
  const homepage = settings?.homepage || {};

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#fafbff] dark:bg-[#060913] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & Headline */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Category Indicator */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <div className="w-6 h-0.5 bg-orange-500 rounded-full" />
              <span className="text-xs font-black uppercase tracking-widest text-orange-500">ABOUT</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight"
            >
              I didn't start with a plan to become an{' '}
              <span className="text-orange-500 inline-block">engineer.</span>
            </motion.h2>

            {/* Story Paragraphs */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium"
            >
              It started with curiosity — opening DevTools and wondering how websites worked. I changed a color, saw the page respond instantly, and thought: <strong className="text-slate-900 dark:text-white font-bold">I can build things like this.</strong>
            </motion.p>
            
            <div className="w-12 h-0.5 bg-orange-500/40 rounded-full" />

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium"
            >
              I moved from copying tutorials to solving real problems. The biggest shift was asking <strong className="text-slate-900 dark:text-white font-bold">"what does the user actually need?"</strong> That question changed how I build.
            </motion.p>

            <div className="w-12 h-0.5 bg-orange-500/40 rounded-full" />

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 italic"
            >
              Every project, every mistake, every late-night debug session has shaped how I think about building software.
            </motion.p>

          </div>

          {/* Right Column: 3D ID Badge Lanyard Clip Visual */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <motion.div
              initial={{ opacity: 0, rotate: 12, y: 20 }}
              whileInView={{ opacity: 1, rotate: 6, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative max-w-[280px] sm:max-w-[320px] group"
            >
              {/* Lanyard Strap Header Visual */}
              <div className="flex flex-col items-center -mb-4 z-20 relative">
                <div className="w-10 h-24 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 dark:from-slate-800 dark:to-slate-700 rounded-sm shadow-md border-x border-slate-300 dark:border-slate-700" />
                <div className="w-12 h-6 rounded-full border-4 border-slate-400 dark:border-slate-600 bg-slate-200 dark:bg-slate-800 -mt-2 shadow-inner" />
              </div>

              {/* ID Card Box */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl text-center space-y-4 relative z-10 group-hover:rotate-0 transition-transform duration-500">
                
                {/* Lanyard Slot Hole */}
                <div className="w-12 h-3 mx-auto bg-slate-200 dark:bg-slate-800 rounded-full border border-slate-300 dark:border-slate-700 shadow-inner" />

                {/* Portrait Picture */}
                <div className="w-44 h-52 mx-auto rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
                  <img
                    src={homepage.profileImage || '/assets/profile.jpeg'}
                    alt="Yashwani Kushwaha"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      if (e.target.src.includes('/assets/profile.jpeg')) {
                        e.target.src = '/profile.jpeg';
                      } else {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400';
                      }
                    }}
                  />
                </div>

                {/* ID Badge Details */}
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                    Web Developer
                  </h3>
                  <p className="text-xs font-bold text-orange-500 uppercase tracking-widest mt-1">
                    B.Tech CSE • 2023 - 2027
                  </p>
                </div>

              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
