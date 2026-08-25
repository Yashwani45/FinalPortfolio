import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, ExternalLink, Calendar, Eye, X } from 'lucide-react';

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
          const cats = ['All', ...new Set(res.data.certificates.map(c => c.category).filter(Boolean))];
          setCategories(cats);
        } else {
          setCerts(fallbackCerts);
          const cats = ['All', ...new Set(fallbackCerts.map(c => c.category))];
          setCategories(cats);
        }
      } catch (err) {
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
      return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    } catch {
      return dateStr;
    }
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#fafbff] dark:bg-[#060913] transition-colors duration-300">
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
            <span className="text-xs font-black uppercase tracking-widest text-orange-500">CREDENTIALS</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Certificates & Badges
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md text-xs sm:text-sm leading-relaxed font-medium">
            Professional credentials, contest accomplishments, and technical course completions.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === cat
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-105'
                  : 'bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-orange-500 hover:border-orange-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Credentials Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 animate-pulse" />
            ))}
          </div>
        ) : filteredCerts.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl">
            <Award className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <p className="text-xs font-bold text-slate-500">No certificates found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCerts.map((cert, index) => (
              <motion.div
                key={cert._id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                onClick={() => setViewerImage(cert.imageUrl)}
              >
                {/* Certificate Preview Image Frame */}
                <div className="relative h-44 bg-slate-950 overflow-hidden">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1589330694653-aded6fac0244?w=800&auto=format&fit=crop';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900/80 backdrop-blur-md text-orange-400 border border-orange-500/30">
                    {cert.category || 'Technical'}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-orange-500 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{cert.issuer}</span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors line-clamp-2 leading-snug">
                      {cert.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-2 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Issued {formatDate(cert.issueDate)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] font-bold text-orange-500 group-hover:underline flex items-center gap-1">
                      View Certificate <Eye className="w-3.5 h-3.5" />
                    </span>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-bold text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
                      >
                        Verify Link <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Fullscreen Certificate Image Modal */}
      <AnimatePresence>
        {viewerImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewerImage(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 z-50 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-orange-500" />
                  Verified Credential Document
                </h3>
                <button onClick={() => setViewerImage(null)} className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl bg-slate-950 overflow-hidden border border-slate-800 flex items-center justify-center">
                <img src={viewerImage} alt="Certificate Full View" className="w-full h-full object-contain max-h-[70vh]" />
              </div>

              <div className="flex justify-end pt-2">
                <a
                  href={viewerImage}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-500/20"
                >
                  Open Full Resolution
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Certificates;
