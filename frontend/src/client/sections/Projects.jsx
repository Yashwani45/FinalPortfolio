import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Code2, Check, Clock, X } from 'lucide-react';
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
      title: 'Brainwave-UI',
      category: 'UI/UX Design',
      thumbnail: '/assets/brainwave.jpeg',
      description: 'A beautiful, modern, luxury landing page layout highlighting next-gen AI tech features with responsive design.',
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
      title: 'Calculator Pro Website',
      category: 'Web Development',
      thumbnail: '/assets/calculator.jpeg',
      description: 'An advanced web calculator supporting math functions, neat button ripple hover states, and history logs.',
      longDescription: 'Simple utility web application featuring high-fidelity responsive buttons layout, dark theme options, and computational history trackers.',
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
      githubLink: 'https://github.com/Yashwani45/Calculaterpro/',
      liveLink: '',
      featured: false,
      status: 'Completed'
    },
    {
      _id: '5',
      title: 'AI Powered Smart Learning & Job Recommender',
      category: 'AI/ML',
      thumbnail: '/assets/path.png',
      description: 'PathPilotAI - A learning pathway builder and job recommendation engine leveraging ML algorithms to parse skill sets.',
      longDescription: '### Project Overview\nAn AI tool designed for final-year engineering students to analyze skill gaps, generate custom study paths, and find matching job descriptions in real-time.',
      techStack: ['Python', 'HTML5', 'CSS3', 'JavaScript'],
      githubLink: 'https://github.com/Yashwani45/url-short/',
      liveLink: '',
      featured: true,
      status: 'Completed'
    },
    {
      _id: '6',
      title: 'Personal Portfolio Website',
      category: 'Web Development',
      thumbnail: '/assets/port.png',
      description: 'A static developer showcase highlighting skills, credentials, certifications, and academic performance.',
      longDescription: 'First iteration of my portfolio site. Hosted statically to display links and certifications sheets.',
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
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
          
          // Build categories array dynamically
          const cats = ['All', ...new Set(res.data.projects.map(p => p.category))];
          setCategories(cats);
        } else {
          setProjects(fallbackProjects);
          const cats = ['All', ...new Set(fallbackProjects.map(p => p.category))];
          setCategories(cats);
        }
      } catch (err) {
        console.error('Failed to load projects, setting fallbacks:', err);
        setProjects(fallbackProjects);
        const cats = ['All', ...new Set(fallbackProjects.map(p => p.category))];
        setCategories(cats);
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
    <section id="projects" className="py-20 relative bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white">
            Projects Showcase
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full mt-3" />
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-lg text-sm">
            Handcrafted applications, AI learning tools, and frontend templates highlighting clean code principles.
          </p>
        </div>

        {/* Filter Navigation */}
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

        {/* Projects Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card rounded-2xl animate-pulse h-96 border border-slate-100 dark:border-slate-800" />
            ))
          ) : filteredProjects.length === 0 ? (
            <div className="col-span-3 text-center text-slate-400 py-12 text-sm">
              No projects match this category.
            </div>
          ) : (
            filteredProjects.map((project) => (
              <motion.div
                key={project._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col group h-full cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Image Container with Hover Zoom */}
                <div className="relative h-48 overflow-hidden bg-slate-900 flex items-center justify-center">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // fallback unsplash grid image
                      e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                  
                  {/* Status Overlay */}
                  <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                    {project.status === 'Completed' ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Clock className="w-3 h-3 text-amber-400" />
                    )}
                    {project.status || 'Completed'}
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-500 to-indigo-500 px-2.5 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-wider shadow-md">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content Block */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-3 group-hover:text-indigo-600 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack & Action triggers */}
                  <div className="mt-5">
                    {/* Tech List */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.techStack?.slice(0, 4).map((tech) => (
                        <span key={tech} className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                      {project.techStack?.length > 4 && (
                        <span className="text-[9px] font-bold text-indigo-500 px-1">+ {project.techStack.length - 4} more</span>
                      )}
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                      {project.githubLink ? (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400 cursor-pointer"
                        >
                          <Github className="w-4 h-4" />
                          Code
                        </a>
                      ) : (
                        <span className="text-xs text-slate-300 dark:text-slate-600 select-none">Private Repo</span>
                      )}

                      {project.liveLink ? (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 cursor-pointer"
                        >
                          Live Link
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-300 dark:text-slate-600 select-none">Not Deployed</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Detailed Project Info Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <motion.div
                className="fixed inset-0 bg-black/75 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
              />
              <motion.div
                className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl z-10 overflow-hidden flex flex-col max-h-[85vh]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
              >
                {/* Header controls */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-900/60 hover:bg-slate-900 rounded-full text-white z-20 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Banner Thumbnail */}
                <div className="h-60 overflow-hidden bg-slate-850 flex items-center justify-center flex-shrink-0 relative">
                  <img
                    src={selectedProject.thumbnail}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-6">
                    <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/20 backdrop-blur-md px-2 py-0.5 rounded border border-indigo-500/30 uppercase tracking-widest">
                      {selectedProject.category}
                    </span>
                    <h4 className="text-xl md:text-2xl font-black text-white mt-2">
                      {selectedProject.title}
                    </h4>
                  </div>
                </div>

                {/* Scrollable details */}
                <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-grow">
                  <div>
                    <h5 className="font-bold text-slate-800 dark:text-white text-xs uppercase tracking-wider text-slate-400 mb-2">Short Summary</h5>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {selectedProject.longDescription && (
                    <div>
                      <h5 className="font-bold text-slate-800 dark:text-white text-xs uppercase tracking-wider text-slate-400 mb-2">Technical Walkthrough</h5>
                      <div className="prose prose-sm dark:prose-invert max-w-none text-slate-600 dark:text-slate-350 text-sm leading-relaxed space-y-2">
                        <ReactMarkdown>{selectedProject.longDescription}</ReactMarkdown>
                      </div>
                    </div>
                  )}

                  <div>
                    <h5 className="font-bold text-slate-800 dark:text-white text-xs uppercase tracking-wider text-slate-400 mb-2">Tech Stack</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack?.map((tech) => (
                        <span key={tech} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-md border border-indigo-500/5">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex-shrink-0">
                    {selectedProject.githubLink && (
                      <a
                        href={selectedProject.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 text-sm cursor-pointer"
                      >
                        <Github className="w-4 h-4" />
                        View Repository
                      </a>
                    )}
                    {selectedProject.liveLink && (
                      <a
                        href={selectedProject.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 text-sm cursor-pointer shadow-lg shadow-indigo-600/15"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Projects;
