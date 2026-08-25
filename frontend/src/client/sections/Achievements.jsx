import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Trophy, Award, ExternalLink, Calendar, Sparkles } from 'lucide-react';

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  const defaultAchievements = [
    {
      title: 'LeetCode Algorithmic Problem Solver',
      description: 'Solved over 350 algorithmic problems in Java and SQL. Earned 4 badges: 50 Days Badge (2025), 50 Days Badge (2026), 100 Days Badge (2025).',
      date: '2026-04-01',
      category: 'Competitive Programming',
      link: 'https://leetcode.com/Yashwani-Kushwaha/'
    },
    {
      title: 'CodeChef Star Rating & Streak Certification',
      description: 'Solved over 450 problems in Java and JavaScript. Awarded the Golden Badge for problem-solving, Diamond Badge for Daily Streak, and 500 Rating certification.',
      date: '2026-03-15',
      category: 'Competitive Programming',
      link: 'https://www.codechef.com/users/yashwani123'
    },
    {
      title: 'IEEE Xplore Research Paper Publication',
      description: 'Co-authored a research paper entitled "An Enhanced Speech Emotion Recognition System using RNN compared with CNN". Achieved an emotion recognition accuracy of 96.96% (outperforming CNN models by 3.03%).',
      date: '2025-11-20',
      category: 'Research Work',
      link: 'https://ieeexplore.ieee.org/document/10985406'
    },
    {
      title: 'HackerRank Problem Solving Badge',
      description: 'Earned 3 badges and 3 credentials in Java, CSS, SQL, and Problem Solving on HackerRank.',
      date: '2025-09-20',
      category: 'Competitive Programming',
      link: 'https://www.hackerrank.com/yashwanikushwah1'
    }
  ];

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const res = await axios.get('/api/achievements');
        if (res.data?.achievements && res.data.achievements.length > 0) {
          setAchievements(res.data.achievements);
        } else {
          setAchievements(defaultAchievements);
        }
      } catch (err) {
        setAchievements(defaultAchievements);
      } finally {
        setLoading(false);
      }
    };
    fetchAchievements();
  }, []);

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    } catch {
      return dateStr;
    }
  };

  return (
    <section id="competitiveprogramming" className="py-24 relative overflow-hidden bg-[#fafbff] dark:bg-[#060913] transition-colors duration-300">
      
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
            <span className="text-xs font-black uppercase tracking-widest text-orange-500">HONORS & METRICS</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Accomplishments & Metrics
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md text-xs sm:text-sm leading-relaxed font-medium">
            Competitive programming rankings, platform milestones, and published IEEE research work.
          </p>
        </div>

        {/* Coding Profiles Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* LeetCode Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl flex flex-col justify-between hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-4">
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg"
                alt="LeetCode"
                className="w-7 h-7 dark:invert"
              />
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded-full">
                LeetCode
              </span>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">350+</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Problems Solved in Java & SQL</p>
              <div className="text-[11px] font-semibold text-slate-400 mt-3">4 Badges (50 & 100 Days Streaks)</div>
            </div>
          </motion.div>

          {/* CodeChef Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl flex flex-col justify-between hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-4">
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/codechef.svg"
                alt="CodeChef"
                className="w-7 h-7 dark:invert"
              />
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded-full">
                CodeChef
              </span>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">450+</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Problems Solved & Golden Badge</p>
              <div className="text-[11px] font-semibold text-slate-400 mt-3">Diamond Badge for Daily Streak</div>
            </div>
          </motion.div>

          {/* IEEE Research Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl flex flex-col justify-between hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-4">
              <Sparkles className="w-7 h-7 text-orange-500" />
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded-full">
                IEEE Xplore
              </span>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">96.96%</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Emotion Recognition Accuracy</p>
              <div className="text-[11px] font-semibold text-slate-400 mt-3">Co-Authored Research Paper (2025)</div>
            </div>
          </motion.div>

        </div>

        {/* Detailed Achievements List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
            <div className="space-y-4 col-span-2">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="h-40 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 animate-pulse" />
              ))}
            </div>
          ) : achievements.length === 0 ? (
            <div className="col-span-2 text-center text-slate-400 py-12 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl text-xs font-bold">
              No achievements recorded.
            </div>
          ) : (
            achievements.map((item, index) => (
              <motion.div
                key={item._id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-6 rounded-3xl flex flex-col justify-between hover:border-orange-500/40 transition-all shadow-xl group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-orange-500/10 text-orange-500 border border-orange-500/20">
                      {item.category || 'Achievement'}
                    </span>

                    {item.date && (
                      <span className="text-[11px] font-semibold text-slate-400">
                        {formatDate(item.date)}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-orange-500 hover:underline transition-colors"
                    >
                      Verify Achievement <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
