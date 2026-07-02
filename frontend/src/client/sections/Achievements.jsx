import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Trophy, Award, ExternalLink, Calendar, Code, CheckCircle } from 'lucide-react';

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  const defaultAchievements = [
    {
      title: 'LeetCode Problem Solver',
      description: 'Solved over 350 algorithmic problems in Java and SQL. Earned 4 badges: 50 Days Badge (2025), 50 Days Badge (2026), 100 Days Badge (2025).',
      date: '2026-04-01',
      category: 'Competitive Programming',
      link: 'https://leetcode.com/Yashwani-Kushwaha/'
    },
    {
      title: 'CodeChef Star Rating',
      description: 'Solved over 450 problems in Java and JavaScript. Awarded the Golden Badge for problem-solving, Diamond Badge for Daily Streak, and 500 Rating certification.',
      date: '2026-03-15',
      category: 'Competitive Programming',
      link: 'https://www.codechef.com/users/yashwani123'
    },
    {
      title: 'Research Paper Publication (IEEE Xplore)',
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
        console.error('Failed to load achievements, setting fallbacks:', err);
        setAchievements(defaultAchievements);
      } finally {
        setLoading(false);
      }
    };
    fetchAchievements();
  }, []);

  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'long' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <section id="competitiveprogramming" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Competitive Programming & Accomplishments
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Coding metrics, competitive platform summaries, and research publications.
          </p>
        </div>

        {/* Coding Profiles Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* LeetCode Card */}
          <div className="glass-card p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between hover:border-indigo-500/20 transition-all">
            <div className="flex items-center justify-between mb-4">
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/leetcode.svg"
                alt="LeetCode"
                className="w-8 h-8 dark:invert"
              />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                LeetCode
              </span>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-800 dark:text-white">350+</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Problems Solved</p>
              <div className="flex flex-wrap gap-1 mt-4">
                <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">50 Days Streak (2025)</span>
                <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">100 Days Streak</span>
              </div>
            </div>
            <a
              href="https://leetcode.com/Yashwani-Kushwaha/"
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:text-indigo-600 cursor-pointer"
            >
              Verify Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CodeChef Card */}
          <div className="glass-card p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between hover:border-indigo-500/20 transition-all">
            <div className="flex items-center justify-between mb-4">
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/codechef.svg"
                alt="CodeChef"
                className="w-8 h-8 dark:invert"
              />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                CodeChef
              </span>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-800 dark:text-white">450+</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Problems Solved</p>
              <div className="flex flex-wrap gap-1 mt-4">
                <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">Golden Badge</span>
                <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">Diamond Streak</span>
              </div>
            </div>
            <a
              href="https://www.codechef.com/users/yashwani123"
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:text-indigo-600 cursor-pointer"
            >
              Verify Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* HackerRank Card */}
          <div className="glass-card p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col justify-between hover:border-indigo-500/20 transition-all">
            <div className="flex items-center justify-between mb-4">
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/hackerrank.svg"
                alt="HackerRank"
                className="w-8 h-8 dark:invert"
              />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                HackerRank
              </span>
            </div>
            <div>
              <div className="text-3xl font-black text-slate-800 dark:text-white">Active</div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">3 Badges & 3 Certs</p>
              <div className="flex flex-wrap gap-1 mt-4">
                <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">Java Certified</span>
                <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">SQL Star</span>
              </div>
            </div>
            <a
              href="https://www.hackerrank.com/yashwanikushwah1"
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:text-indigo-600 cursor-pointer"
            >
              Verify Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Accomplishments Timeline */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-6">
            <Trophy className="w-5 h-5 text-indigo-500" />
            Timeline of Accomplishments
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loading ? (
              Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="glass-card p-5 rounded-2xl animate-pulse h-32 border border-slate-100 dark:border-slate-800" />
              ))
            ) : achievements.length === 0 ? (
              <div className="text-center text-slate-400 py-8 text-sm">
                No achievements recorded yet.
              </div>
            ) : (
              achievements.map((ach, index) => (
                <motion.div
                  key={ach._id || index}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="glass-card p-6 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
                >
                  <div>
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(ach.date)}
                      </span>
                      <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                        {ach.category}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-800 dark:text-white text-sm md:text-base group-hover:text-indigo-500 transition-colors">
                      {ach.title}
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm mt-2 leading-relaxed line-clamp-3">
                      {ach.description}
                    </p>
                  </div>

                  {ach.link && (
                    <a
                      href={ach.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 flex items-center gap-1 text-xs font-semibold text-indigo-500 hover:text-indigo-600 w-fit cursor-pointer"
                    >
                      View Verification Source
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </motion.div>
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;
export { Achievements as CompetitiveProfiles };
