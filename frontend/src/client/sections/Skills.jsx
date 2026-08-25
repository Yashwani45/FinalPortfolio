import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Code, Database, Rocket, Cpu } from 'lucide-react';

const Skills = () => {
  const [pillars, setPillars] = useState([
    {
      num: '01',
      icon: Code,
      title: 'Frontend Engineering',
      pills: ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5 / CSS3', 'Framer Motion'],
      description: 'Building responsive interfaces with thoughtful motion, reusable components, and clear user flows.',
      appliedIn: 'MERN Portfolio • Brainwave AI • FitnessTracker',
    },
    {
      num: '02',
      icon: Database,
      title: 'Backend Architecture',
      pills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Java', 'SQL'],
      description: 'Designing reliable APIs, data models, authentication flows, and service-driven backend systems.',
      appliedIn: 'PayNova • PathPilot AI • Portfolio CMS',
    },
    {
      num: '03',
      icon: Rocket,
      title: 'Deployment & Tooling',
      pills: ['AWS', 'Render', 'Vercel', 'MongoDB Atlas', 'Git', 'GitHub', 'VS Code'],
      description: 'Taking full-stack products from local development to stable, accessible production deployments.',
      appliedIn: 'Personal Portfolio • PayNova • FitnessTracker',
    },
  ]);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await axios.get('/api/skills');
        if (res.data?.skills && res.data.skills.length > 0) {
          const fetchedSkills = res.data.skills;
          
          // Group skills robustly
          const frontendPills = [];
          const backendPills = [];
          const toolingPills = [];

          fetchedSkills.forEach(s => {
            if (!s.category || !s.name) return;
            const category = s.category.trim().toLowerCase();
            if (category === 'frontend') {
              frontendPills.push(s.name);
            } else if (['backend', 'databases', 'programming languages'].includes(category)) {
              backendPills.push(s.name);
            } else {
              toolingPills.push(s.name);
            }
          });

          setPillars([
            {
              num: '01',
              icon: Code,
              title: 'Frontend Engineering',
              pills: frontendPills.length > 0 ? frontendPills : ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5 / CSS3'],
              description: 'Building responsive interfaces with thoughtful motion, reusable components, and clear user flows.',
              appliedIn: 'MERN Portfolio • Brainwave AI • FitnessTracker',
            },
            {
              num: '02',
              icon: Database,
              title: 'Backend Architecture',
              pills: backendPills.length > 0 ? backendPills : ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Java', 'SQL'],
              description: 'Designing reliable APIs, data models, authentication flows, and service-driven backend systems.',
              appliedIn: 'PayNova • PathPilot AI • Portfolio CMS',
            },
            {
              num: '03',
              icon: Rocket,
              title: 'Deployment & Tooling',
              pills: toolingPills.length > 0 ? toolingPills : ['AWS', 'Render', 'Vercel', 'Git', 'GitHub', 'VS Code'],
              description: 'Taking full-stack products from local development to stable, accessible production deployments.',
              appliedIn: 'Personal Portfolio • PayNova • FitnessTracker',
            },
          ]);
        }
      } catch (err) {
        console.error('Error loading skills from database:', err);
      }
    };
    fetchSkills();
  }, []);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#fafbff] dark:bg-[#060913] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-2"
          >
            <div className="w-6 h-0.5 bg-orange-500 rounded-full" />
            <span className="text-xs font-black uppercase tracking-widest text-orange-500">SKILLS</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Technical Expertise
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md text-xs sm:text-sm leading-relaxed font-medium">
            Technologies I use to build scalable products.
          </p>
        </div>

        {/* 3 Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-8 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden group hover:border-orange-500/50 hover:shadow-2xl transition-all duration-300"
              >
                {/* Number Watermark */}
                <span className="absolute top-4 right-16 text-6xl font-black text-slate-100 dark:text-slate-800/40 select-none pointer-events-none z-0">
                  {pillar.num}
                </span>

                <div>
                  {/* Top Row: Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-black text-orange-500 tracking-wider">
                      {pillar.num}
                    </span>
                    <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-500 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-orange-500 transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 my-6">
                    {pillar.pills.map((pill) => (
                      <span
                        key={pill}
                        className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-xs font-bold text-slate-700 dark:text-slate-300"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {pillar.description}
                  </p>
                </div>

                {/* Footer: Applied In */}
                <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    APPLIED IN
                  </div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                    {pillar.appliedIn}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
