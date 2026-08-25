import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackJourney = [
    {
      num: '01',
      year: '2023',
      title: 'Curiosity',
      quote: 'The web is a canvas — anyone can build on it.',
      description: 'Discovered web development by inspecting websites and wondering how they worked. Built my first HTML page and felt the thrill of creating something from nothing.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      num: '02',
      year: 'EARLY 2024',
      title: 'Learning Fundamentals',
      quote: 'Fundamentals matter more than frameworks.',
      description: 'Dove deep into JavaScript, CSS layouts, and responsive design. Spent months building small projects that broke often and taught everything.',
      technologies: ['JS', 'CSS Layouts', 'Java', 'SQL'],
    },
    {
      num: '03',
      year: '2025',
      title: 'Building Real Products',
      quote: 'From tutorials to solving real user needs.',
      description: 'Codesoft Web Development Internship. Built full-stack MERN products (Fitness Tracker, PayNova, PathPilot AI), published IEEE research on emotion recognition, and earned competitive programming badges.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    },
    {
      num: '04',
      year: 'PRESENT',
      title: 'Engineering Scalable Systems',
      quote: 'Crafting reliable software with strong UX.',
      description: 'Preparing for full-time engineering placement opportunities, system design interviews, and freelance web product projects.',
      technologies: ['System Design', 'AWS', 'REST APIs', 'Full Stack MERN'],
    }
  ];

  useEffect(() => {
    const fetchExp = async () => {
      try {
        const res = await axios.get('/api/experiences');
        if (res.data?.experiences && res.data.experiences.length > 0) {
          const formatted = res.data.experiences.map((exp, idx) => ({
            num: `0${idx + 1}`,
            year: exp.duration || '2025',
            title: exp.role || exp.companyName,
            quote: 'Fundamentals matter more than frameworks.',
            description: exp.description,
            technologies: Array.isArray(exp.technologies) ? exp.technologies : (exp.technologies ? exp.technologies.split(',') : []),
          }));
          setExperiences(formatted);
        } else {
          setExperiences(fallbackJourney);
        }
      } catch (err) {
        setExperiences(fallbackJourney);
      } finally {
        setLoading(false);
      }
    };
    fetchExp();
  }, []);

  return (
    <section id="intern-implant" className="py-24 relative overflow-hidden bg-[#fafbff] dark:bg-[#060913] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-2"
          >
            <div className="w-6 h-0.5 bg-orange-500 rounded-full" />
            <span className="text-xs font-black uppercase tracking-widest text-orange-500">JOURNEY</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            How I got here
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md text-xs sm:text-sm leading-relaxed font-medium">
            Not a list of job titles — the turning points that shaped how I think and build.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-orange-500/40 -translate-x-1/2 hidden md:block" />

          <div className="space-y-16">
            {experiences.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={index} className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Center Node Circle */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-orange-500 ring-4 ring-orange-500/20 hidden md:block z-10" />

                  {/* Card Container */}
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`w-full md:w-[46%] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-8 rounded-3xl shadow-xl relative overflow-hidden group hover:border-orange-500/50 hover:shadow-2xl transition-all duration-300`}
                  >
                    {/* Big Watermark Number on Top-Left or Top-Right */}
                    <span className="absolute top-3 right-6 text-7xl font-black text-slate-100 dark:text-slate-800/40 select-none pointer-events-none z-0">
                      {item.num}
                    </span>

                    <div className="relative z-10 space-y-4">
                      
                      {/* Top Row: Year Pill Badge */}
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 border border-orange-200/60 dark:border-orange-900/40">
                          {item.year}
                        </span>
                      </div>

                      {/* Main Title */}
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-orange-500 transition-colors">
                        {item.title}
                      </h3>

                      {/* Description Paragraph */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        {item.description}
                      </p>

                      {/* Quote Box Callout with Orange Accent Line */}
                      {item.quote && (
                        <div className="p-3.5 rounded-2xl bg-orange-500/5 border-l-2 border-orange-500 text-xs font-bold italic text-slate-800 dark:text-slate-200 flex items-center justify-between">
                          <span>"{item.quote}"</span>
                          <span className="text-orange-500 text-sm font-serif">“</span>
                        </div>
                      )}

                      {/* Tech Stack Tags at Bottom */}
                      {item.technologies && item.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {item.technologies.map((t, i) => (
                            <span key={i} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                              {typeof t === 'string' ? t.trim() : t}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
