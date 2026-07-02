import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Eye, Download, X } from 'lucide-react';

const Certificates = () => {
  const [certs, setCerts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [viewerImage, setViewerImage] = useState(null);

  const fallbackCerts = [
    { title: 'GFG 160 Algorithmic Challenge', issuer: 'GeeksforGeeks', issueDate: '2025-12-15', imageUrl: '/assets/certifications/gfg160.png', category: 'Programming' },
    { title: 'Array Coding Certification', issuer: 'HackerRank', issueDate: '2025-08-10', imageUrl: '/assets/certifications/Arrays.png', category: 'Algorithms' },
    { title: 'Python Programming', issuer: 'Great Learning', issueDate: '2025-06-20', imageUrl: '/assets/certifications/python.jpeg', category: 'Programming' },
    { title: 'CodeChef Daily Streaks Streak', issuer: 'CodeChef', issueDate: '2025-11-05', imageUrl: '/assets/certifications/codechef.png', category: 'Competitive Programming' },
    { title: 'SQL Problem Solving Badge', issuer: 'HackerRank', issueDate: '2025-09-12', imageUrl: '/assets/certifications/sqphackerrank.png', category: 'Databases' },
    { title: 'HTML and CSS Development', issuer: 'Udemy', issueDate: '2025-05-18', imageUrl: '/assets/certifications/htmlcss.jpeg', category: 'Frontend' },
    { title: 'Cisco Networking Essentials', issuer: 'Cisco Academy', issueDate: '2025-07-22', imageUrl: '/assets/certifications/cisco.png', category: 'Technical' },
    { title: 'Edureka Web Technologies', issuer: 'Edureka', issueDate: '2025-04-10', imageUrl: '/assets/certifications/edureka.jpeg', category: 'Frontend' },
    { title: 'Accenture Virtual Internship', issuer: 'Accenture', issueDate: '2025-10-18', imageUrl: '/assets/certifications/accenture.png', category: 'Internship' },
    { title: 'Advanced CSS Layouts', issuer: 'HackerRank', issueDate: '2025-09-02', imageUrl: '/assets/certifications/css.png', category: 'Frontend' },
    { title: 'Hackathon Contributor Certificate', issuer: 'Bansal College', issueDate: '2025-10-30', imageUrl: '/assets/certifications/hackathon.jpeg', category: 'Events' }
  ];

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await axios.get('/api/certificates');
        if (res.data?.certificates && res.data.certificates.length > 0) {
          setCerts(res.data.certificates);
          const cats = ['All', ...new Set(res.data.certificates.map(c => c.category))];
          setCategories(cats);
        } else {
          setCerts(fallbackCerts);
          const cats = ['All', ...new Set(fallbackCerts.map(c => c.category))];
          setCategories(cats);
        }
      } catch (err) {
        console.error('Failed to load certificates:', err);
        setCerts(fallbackCerts);
        const cats = ['All', ...new Set(fallbackCerts.map(c => c.category))];
        setCategories(cats);
      } finally {
        setLoading(false);
      }
    };
    fetchCerts();
  }, []);

  const filteredCerts = activeFilter === 'All'
    ? certs
    : certs.filter(c => c.category === activeFilter);

  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'short' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Certificates & Badges
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Professional credentials, contest accomplishments, and technical course completions.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                activeFilter === cat
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card rounded-2xl animate-pulse h-60 border border-slate-100 dark:border-slate-800" />
            ))
          ) : filteredCerts.length === 0 ? (
            <div className="col-span-3 text-center text-slate-400 py-12 text-sm">
              No certificates listed.
            </div>
          ) : (
            filteredCerts.map((cert) => (
              <motion.div
                key={cert._id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-sm hover:shadow-lg overflow-hidden flex flex-col group relative"
              >
                {/* Image Container with Actions overlay on Hover */}
                <div className="relative h-44 overflow-hidden bg-slate-900 flex items-center justify-center">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-350"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=400';
                    }}
                  />

                  {/* Dark mask overlay on Hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 transition-opacity duration-300">
                    <button
                      onClick={() => setViewerImage(cert.imageUrl)}
                      className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 text-white cursor-pointer"
                      title="View Fullscreen"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <a
                      href={cert.imageUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 text-white cursor-pointer"
                      title="Download File"
                    >
                      <Download className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Meta details */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded">
                      {cert.category}
                    </span>
                    <h4 className="text-sm md:text-base font-bold text-slate-800 dark:text-white mt-2.5 line-clamp-1">
                      {cert.title}
                    </h4>
                  </div>
                  
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-semibold mt-4">
                    <span>{cert.issuer}</span>
                    <span>{formatDate(cert.issueDate)}</span>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Fullscreen view modal */}
        <AnimatePresence>
          {viewerImage && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                className="fixed inset-0 bg-black/90 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setViewerImage(null)}
              />
              <motion.div
                className="relative max-w-4xl w-full max-h-[90vh] z-10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <button
                  onClick={() => setViewerImage(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-900/60 hover:bg-slate-900 rounded-full text-white z-20 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={viewerImage}
                  alt="Certificate Zoom"
                  className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/5"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Certificates;
