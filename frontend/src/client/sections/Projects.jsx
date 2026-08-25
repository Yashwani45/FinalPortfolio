import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Code2, X, Star, Eye } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  const fallbackProjects = [
    {
      _id: '1',
      title: 'Fitness Tracker Website',
      category: 'Web Development',
      thumbnail: '/assets/output.png',
      description: 'An AI-powered web dashboard that logs, tracks, and charts fitness metrics, workout regimens, and nutritional intake.',
      longDescription: '### Features\n- Workout Logging & Tracking\n- AI Advice on meals & calories\n- Responsive analytics charts for weight loss progress\n- Full responsive UI (Mobile, Desktop)',
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Vanilla CSS'],
      githubLink: 'https://github.com/Yashwani45/FitnessTracker/',
      liveLink: '',
      featured: true,
      status: 'Completed'
    },
    {
      _id: '2',
      title: 'Brainwave AI UI Platform',
      category: 'UI/UX Design',
      thumbnail: '/assets/brainwave.jpeg',
      description: 'A beautiful, modern landing page layout highlighting next-gen AI tech features with glassmorphic cards and micro-animations.',
      longDescription: '### Design Inspiration\nInspired by Stripe, Framer, and Apple. Built with modular components, smooth page scrolling animations, and glassmorphic card overlays.',
      techStack: ['React.js', 'Tailwind CSS', 'Framer Motion'],
      githubLink: 'https://github.com/Yashwani45/Brainwave-UI/',
      liveLink: '',
      featured: true,
      status: 'Completed'
    },
    {
      _id: '3',
      title: 'PayNova Digital Transaction Platform',
      category: 'Web Development',
      thumbnail: '/assets/paynova.jpeg',
      description: 'A digital payment layout with client dashboard panels to initiate mock transactions, view ledger reports, and transfer funds.',
      longDescription: '### Banking features\n- Mock money transfers\n- Transaction ledger logs\n- Visual dashboard panels\n- Secure inputs checks',
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'SQL'],
      githubLink: 'https://github.com/Yashwani45/PayNova/',
      liveLink: '',
      featured: false,
      status: 'Completed'
    },
    {
      _id: '4',
      title: 'PathPilot AI - Smart Job Recommender',
      category: 'AI/ML',
      thumbnail: '/assets/path.png',
      description: 'A learning pathway builder and job recommendation engine leveraging ML algorithms to parse engineering skill sets.',
      longDescription: '### Project Overview\nAn AI tool designed for final-year engineering students to analyze skill gaps, generate custom study paths, and find matching job descriptions in real-time.',
      techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
      githubLink: 'https://github.com/Yashwani45/url-short/',
      liveLink: '',
      featured: true,
      status: 'Completed'
    },
    {
      _id: '5',
      title: 'Personal Portfolio Platform',
      category: 'Web Development',
      thumbnail: '/assets/port.png',
      description: 'Full-stack portfolio and admin CMS with analytics telemetry, dynamic skills catalog, resume versions, and inquiry inbox.',
      longDescription: '### Stack Architecture\nBuilt with MERN stack (MongoDB, Express, React, Node.js) featuring JWT authentication, admin REST API endpoints, Recharts analytics telemetry, and responsive glassmorphism.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      githubLink: 'https://github.com/Yashwani45/Personal-Portfolio-main',
      liveLink: 'https://portfolio-site-9840.onrender.com',
      featured: true,
      status: 'Completed'
    }
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get('/api/projects');
        if (res.data?.projects && res.data.projects.length > 0) {
          setProjects(res.data.projects);
          const cats = ['All', ...new Set(res.data.projects.map(p => p.category).filter(Boolean))];
          setCategories(cats);
        } else {
          setProjects(fallbackProjects);
          setCategories(['All', 'Web Development', 'UI/UX Design', 'AI/ML']);
        }
      } catch (err) {
        setProjects(fallbackProjects);
        setCategories(['All', 'Web Development', 'UI/UX Design', 'AI/ML']);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#fafbff] dark:bg-[#060913] transition-colors duration-300">
      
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
            <span className="text-xs font-black uppercase tracking-widest text-orange-500">WORK</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white"
          >
            Selected Product Work
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-md text-xs sm:text-sm leading-relaxed font-medium">
            Full-stack web applications, UI design prototypes, and engineered solutions.
          </p>
        </div>

        {/* Category Filter Pills */}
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

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 animate-pulse" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-3xl">
            <Code2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-500">No projects found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => {
              const isFeatured = project.featured || project.isFeatured;
              return (
                <motion.div
                  key={project._id || index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Thumbnail Image Frame */}
                  <div className="relative h-52 bg-slate-950 overflow-hidden">
                    <img
                      src={project.thumbnail || project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Header Badges */}
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                      {isFeatured && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 backdrop-blur-md flex items-center gap-1 shadow-md">
                          <Star className="w-3 h-3 fill-amber-300" /> Featured
                        </span>
                      )}
                    </div>

                    <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900/80 text-orange-400 border border-orange-500/30 backdrop-blur-md shadow-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-orange-500 transition-colors line-clamp-1">
                        {project.title}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed font-medium">
                        {project.description}
                      </p>

                      {/* Tech Stack Pills */}
                      {project.techStack && (
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {(Array.isArray(project.techStack) ? project.techStack : project.techStack.split(',')).slice(0, 4).map((tech, idx) => (
                            <span key={idx} className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                              {tech.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Footer Links */}
                    <div className="flex items-center justify-between pt-4 mt-6 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold text-orange-500 group-hover:underline flex items-center gap-1">
                        View Details <Eye className="w-3.5 h-3.5" />
                      </span>

                      <div className="flex items-center gap-3">
                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-orange-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                            title="GitHub Source Code"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/30 hover:bg-orange-500 hover:text-white transition-colors"
                            title="Live Demo"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 md:p-8 z-50 max-h-[90vh] overflow-y-auto space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500/10 text-orange-500 border border-orange-500/20">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate max-w-md">{selectedProject.title}</h3>
                </div>
                <button onClick={() => setSelectedProject(null)} className="p-1.5 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Cover Banner */}
              <div className="h-60 rounded-2xl bg-slate-950 overflow-hidden relative border border-slate-800">
                <img src={selectedProject.thumbnail || selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>

              {/* Markdown Content & Overview */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Project Overview</h4>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{selectedProject.description}</p>
                
                {selectedProject.longDescription && (
                  <div className="prose prose-xs dark:prose-invert max-w-none pt-2 text-slate-700 dark:text-slate-300 font-medium">
                    <ReactMarkdown>{selectedProject.longDescription}</ReactMarkdown>
                  </div>
                )}
              </div>

              {/* Tech Stack */}
              {selectedProject.techStack && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {(Array.isArray(selectedProject.techStack) ? selectedProject.techStack : selectedProject.techStack.split(',')).map((t, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300">
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTAs */}
              <div className="flex items-center justify-between pt-5 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  {selectedProject.githubLink && (
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-orange-500 transition-colors"
                    >
                      <Github className="w-4 h-4" /> Source Code
                    </a>
                  )}
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-500/20 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
