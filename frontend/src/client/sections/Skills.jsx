import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [activeTab, setActiveTab] = useState('Frontend');
  const [loading, setLoading] = useState(true);

  const categories = ['Frontend', 'Backend', 'Programming Languages', 'Databases', 'Tools', 'Technologies'];

  // Fallback static skills if API call fails
  const fallbackSkills = [
    { name: 'HTML5', category: 'Frontend', proficiency: 95, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', category: 'Frontend', proficiency: 90, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', category: 'Frontend', proficiency: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'React.js', category: 'Frontend', proficiency: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Tailwind CSS', category: 'Frontend', proficiency: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Node.js', category: 'Backend', proficiency: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express.js', category: 'Backend', proficiency: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'Java', category: 'Programming Languages', proficiency: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
    { name: 'SQL', category: 'Programming Languages', proficiency: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'MongoDB', category: 'Databases', proficiency: 80, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'AWS', category: 'Technologies', proficiency: 60, icon: '/assets/aws.png' },
    { name: 'System Design', category: 'Technologies', proficiency: 70, icon: '/assets/certifications/systemdesign.png' },
    { name: 'GitHub', category: 'Tools', proficiency: 90, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Canva', category: 'Tools', proficiency: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
    { name: 'VS Code', category: 'Tools', proficiency: 90, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
    { name: 'IntelliJ IDEA', category: 'Tools', proficiency: 85, icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg' }
  ];

  // Helper to map icon names from DB to real URLs if they are short slugs
  const getIconUrl = (skill) => {
    if (!skill.icon) return '';
    if (skill.icon.startsWith('http') || skill.icon.startsWith('/') || skill.icon.startsWith('.')) {
      return skill.icon;
    }
    
    // Slugs lookup table
    const deviconSlugs = {
      html5: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
      css3: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
      javascript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
      react: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      tailwindcss: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
      nodejs: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
      express: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
      java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      mysql: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
      mongodb: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
      github: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      canva: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg',
      vscode: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',
      intellij: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg',
      aws: '/assets/aws.png',
      systemdesign: '/assets/certifications/systemdesign.png',
      netlify: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg',
      render: '/assets/render.png'
    };

    return deviconSlugs[skill.icon.toLowerCase()] || `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon.toLowerCase()}/${skill.icon.toLowerCase()}-original.svg`;
  };

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await axios.get('/api/skills');
        if (res.data?.skills && res.data.skills.length > 0) {
          setSkills(res.data.skills);
        } else {
          setSkills(fallbackSkills);
        }
      } catch (err) {
        console.error('Failed to fetch skills from API, loading fallbacks:', err);
        setSkills(fallbackSkills);
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  const filteredSkills = skills.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Skills & Expertise
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Categorized technical capabilities, developer tools, and programming proficiency levels.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                activeTab === cat
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {loading ? (
            // Skeletons
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card p-5 rounded-2xl border border-slate-100 dark:border-slate-800 animate-pulse h-24" />
            ))
          ) : filteredSkills.length === 0 ? (
            <div className="col-span-2 text-center text-slate-400 py-8 text-sm">
              No skills listed in this category yet.
            </div>
          ) : (
            filteredSkills.map((skill) => (
              <motion.div
                key={skill._id || skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-5 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-5 hover:border-indigo-500/30 transition-all shadow-sm group relative overflow-hidden shiny-hover-card"
              >
                {/* Skill Icon */}
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-950 p-2.5 shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center flex-shrink-0">
                  <img
                    src={getIconUrl(skill)}
                    alt={skill.name}
                    className="w-full object-contain aspect-square"
                    onError={(e) => {
                      // Fallback SVG if image not found
                      e.target.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg';
                    }}
                  />
                </div>

                {/* Skill Details & Progress */}
                <div className="flex-grow">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-slate-800 dark:text-white text-sm md:text-base">
                      {skill.name}
                    </span>
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                      {skill.proficiency}%
                    </span>
                  </div>

                  {/* Progress track */}
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                  
                  {skill.projectCount > 0 && (
                    <span className="text-[10px] text-slate-400 mt-1.5 block">
                      Used in {skill.projectCount} project{skill.projectCount > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
