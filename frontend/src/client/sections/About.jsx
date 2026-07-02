import React from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { BookOpen, MapPin, Calendar, Award, FileText } from 'lucide-react';

const About = () => {
  const { settings } = useSettings();
  const homepage = settings?.homepage || {};

  const educationList = [
    {
      level: 'Under Graduate - B.Tech (Computer Science & Engineering)',
      school: 'Bansal College of Engineering',
      location: 'Mandideep, Bhopal',
      duration: '2023 - 2027',
      score: 'Percentage - 85.6% or CGPA - 8.56',
    },
    {
      level: 'Higher Secondary School',
      school: 'Govt Girls Higher Secondary School',
      location: 'Seoni-Malwa, Madhya Pradesh',
      duration: '2022 - 2023',
      score: 'Percentage - 80%',
    },
    {
      level: 'Secondary School',
      school: 'Prayagi Shiksha Niketan High School',
      location: 'Seoni-Malwa, Madhya Pradesh',
      duration: '2020 - 2021',
      score: 'Percentage - 77%',
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Getting to know my technical motivation, academic credentials, and career goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Personal Introduction & Stats */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white">
              My Passion for Creating and Solving
            </h3>
            
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
              I am Yashwani Kushwaha, a final-year B.Tech CSE student at Bansal College of Engineering. I possess strong logical reasoning, algorithmic problem-solving capabilities, and a love for web development. 
            </p>
            
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
              Throughout my academic journey, I have focused on core computer science fundamentals—covering System Design, SQL Databases, MERN Stack web application architectures, and competitive programming. I am actively preparing for placements, internships, and freelance projects where I can deliver value and learn alongside seasoned engineers.
            </p>

            {/* Quick Stat Tiles */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass-card p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                <div className="text-2xl font-black text-indigo-500">8.56</div>
                <div className="text-xs text-slate-400 font-semibold mt-1">B.Tech CGPA</div>
              </div>
              <div className="glass-card p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-center">
                <div className="text-2xl font-black text-indigo-500">800+</div>
                <div className="text-xs text-slate-400 font-semibold mt-1">Problems Solved</div>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="/api/resumes/download/active"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500 hover:text-white text-indigo-600 dark:text-indigo-400 font-semibold transition-all text-xs"
              >
                <FileText className="w-4 h-4" />
                View Full Resume Version
              </a>
            </div>
          </div>

          {/* Right Column: Education Timeline */}
          <div id="education" className="lg:col-span-6 flex flex-col space-y-6">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              Academic History
            </h3>

            <div className="relative border-l border-slate-200 dark:border-slate-800 pl-6 ml-2 space-y-8">
              {educationList.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline bullet dot */}
                  <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-500 flex items-center justify-center group-hover:scale-120 transition-transform">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  </span>

                  {/* Education content block */}
                  <div className="glass-card p-5 rounded-xl border border-slate-100 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-shadow">
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm md:text-base">
                      {edu.level}
                    </h4>
                    <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-1">
                      {edu.school}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {edu.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.duration}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 bg-indigo-500/5 dark:bg-indigo-500/10 px-2.5 py-1.5 rounded-md border border-indigo-500/10 w-fit">
                      <Award className="w-3.5 h-3.5 text-indigo-500" />
                      <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
