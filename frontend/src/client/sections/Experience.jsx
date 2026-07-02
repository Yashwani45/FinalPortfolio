import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, CheckSquare, Award, X } from 'lucide-react';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);

  const fallbackExp = [
    {
      _id: '1',
      companyName: 'Codesoft',
      companyLogo: '/assets/mern.png',
      role: 'Web Development Intern',
      duration: '10th Oct, 2025 to 10th Nov, 2025',
      description: 'Learnt basics of HTML5, CSS3, JavaScript, and Canva. Built static web structures, styled elements with CSS layouts, and added interactivity using vanilla JS.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Canva'],
      completionCertificateUrl: '/assets/certifications/codesoft.jpeg',
    }
  ];

  useEffect(() => {
    const fetchExp = async () => {
      try {
        const res = await axios.get('/api/experiences');
        if (res.data?.experiences && res.data.experiences.length > 0) {
          setExperiences(res.data.experiences);
        } else {
          setExperiences(fallbackExp);
        }
      } catch (err) {
        console.error('Failed to load experiences, setting fallbacks:', err);
        setExperiences(fallbackExp);
      } finally {
        setLoading(false);
      }
    };
    fetchExp();
  }, []);

  return (
    <section id="intern-implant" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Internship & Work Experience
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Professional internships, implant training details, and core technologies practiced.
          </p>
        </div>

        {/* Experience Timeline Grid */}
        <div className="max-w-3xl mx-auto space-y-6">
          {loading ? (
            <div className="glass-card p-6 rounded-2xl animate-pulse h-40" />
          ) : experiences.length === 0 ? (
            <div className="text-center text-slate-400 py-8 text-sm">
              No experiences recorded yet.
            </div>
          ) : (
            experiences.map((exp, index) => (
              <motion.div
                key={exp._id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-6 items-start hover:border-indigo-500/20 transition-all shadow-sm relative group cursor-pointer"
                onClick={() => exp.completionCertificateUrl && setSelectedCert(exp.completionCertificateUrl)}
              >
                {/* Company Logo container */}
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-2 shadow-sm flex items-center justify-center flex-shrink-0">
                  <img
                    src={exp.companyLogo || '/assets/mern.png'}
                    alt={exp.companyName}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=100';
                    }}
                  />
                </div>

                {/* Experience details */}
                <div className="flex-grow">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 dark:text-white">
                        {exp.role}
                      </h4>
                      <p className="text-sm text-indigo-600 dark:text-indigo-400 font-bold mt-0.5">
                        {exp.companyName}
                      </p>
                    </div>
                    
                    <span className="flex items-center gap-1 text-xs text-slate-400 font-semibold bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full w-fit">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.duration}
                    </span>
                  </div>

                  {/* Tasks description */}
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Tech stack badges */}
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      {exp.technologies.map(tech => (
                        <span
                          key={tech}
                          className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action prompt if cert exists */}
                  {exp.completionCertificateUrl && (
                    <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-pink-500 hover:text-indigo-500 transition-colors">
                      <Award className="w-4 h-4 animate-bounce" />
                      Click here to view internship certificate
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Certificate viewer popup modal */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                className="fixed inset-0 bg-black/85 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
              />
              <motion.div
                className="relative bg-white dark:bg-slate-900 p-2 rounded-2xl max-w-3xl w-full shadow-2xl z-10 overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-900/60 hover:bg-slate-900 rounded-full text-white z-20 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={selectedCert}
                  alt="Internship Certificate"
                  className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
                  onError={(e) => {
                    // Fallback to static codesoft path just in case of extension mismatch
                    e.target.src = '/assets/certifications/codesoft.jpeg';
                  }}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Experience;
