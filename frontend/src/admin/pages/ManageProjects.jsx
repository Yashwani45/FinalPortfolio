import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, Plus, Search, Filter, Edit3, Trash2, ExternalLink, 
  Github, Star, Upload, X, CheckCircle2, Clock, Eye, Layers,
  ArrowUpDown, Image as ImageIcon, Sparkles, FolderGit2
} from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = ["All", "Web Development", "UI/UX Design", "AI/ML", "Mobile App"];
const STATUSES = ["All Statuses", "Completed", "Ongoing"];

const emptyForm = {
  title: "",
  category: "Web Development",
  description: "",
  longDescription: "",
  thumbnail: "",
  images: "",
  techStack: "",
  githubLink: "",
  liveLink: "",
  featured: false,
  status: "Completed",
  displayOrder: 0,
};

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');
  const [sortBy, setSortBy] = useState('newest');
  
  // Modal & Detail Drawer states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const [detailProject, setDetailProject] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/projects");
      setProjects(data.projects || []);
    } catch (err) {
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || "",
      category: project.category || "Web Development",
      description: project.description || "",
      longDescription: project.longDescription || "",
      thumbnail: project.thumbnail || project.imageUrl || "",
      images: Array.isArray(project.images) ? project.images.join(", ") : "",
      techStack: Array.isArray(project.techStack)
        ? project.techStack.join(", ")
        : project.techStack || "",
      githubLink: project.githubLink || "",
      liveLink: project.liveLink || "",
      featured: project.featured || project.isFeatured || false,
      status: project.status || "Completed",
      displayOrder: project.displayOrder || 0,
    });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fd = new FormData();
    fd.append("file", file);
    setUploading(true);
    try {
      const { data } = await axios.post("/api/upload", fd);
      setForm((prev) => ({ ...prev, thumbnail: data.url }));
      toast.success("Image uploaded successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || err.response?.data?.error || "Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleQuickToggleFeatured = async (project) => {
    try {
      const updatedFeatured = !project.featured;
      await axios.put(`/api/projects/${project._id}`, { featured: updatedFeatured });
      toast.success(`Project ${updatedFeatured ? 'marked as Featured' : 'unfeatured'}`);
      setProjects(prev => prev.map(p => p._id === project._id ? { ...p, featured: updatedFeatured } : p));
    } catch {
      toast.error("Failed to update featured status");
    }
  };

  const handleQuickToggleStatus = async (project) => {
    try {
      const newStatus = project.status === 'Completed' ? 'Ongoing' : 'Completed';
      await axios.put(`/api/projects/${project._id}`, { status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
      setProjects(prev => prev.map(p => p._id === project._id ? { ...p, status: newStatus } : p));
    } catch {
      toast.error("Failed to update project status");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Project title is required");

    setSubmitting(true);
    const payload = {
      ...form,
      featured: form.featured,
      isFeatured: form.featured,
      thumbnail: form.thumbnail,
      imageUrl: form.thumbnail,
      images: typeof form.images === "string"
        ? form.images.split(",").map((img) => img.trim()).filter(Boolean)
        : form.images,
      techStack: typeof form.techStack === "string"
        ? form.techStack.split(",").map((t) => t.trim()).filter(Boolean)
        : form.techStack,
    };

    try {
      if (editingId) {
        await axios.put(`/api/projects/${editingId}`, payload);
        toast.success("Project updated successfully!");
      } else {
        await axios.post("/api/projects", payload);
        toast.success("Project created successfully!");
      }
      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save project");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await axios.delete(`/api/projects/${itemToDelete}`);
      toast.success("Project deleted successfully");
      setDeleteModalOpen(false);
      setItemToDelete(null);
      fetchProjects();
    } catch {
      toast.error("Failed to delete project");
    }
  };

  // Filter & Sort Logic
  const filteredProjects = projects.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All Statuses' || p.status === selectedStatus;
    const matchesSearch = 
      p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (Array.isArray(p.techStack) && p.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));

    return matchesCategory && matchesStatus && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    if (sortBy === 'order') return (a.displayOrder || 0) - (b.displayOrder || 0);
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0); // default newest
  });

  const featuredCount = projects.filter(p => p.featured || p.isFeatured).length;
  const completedCount = projects.filter(p => p.status === 'Completed').length;
  const ongoingCount = projects.filter(p => p.status === 'Ongoing').length;

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar with SaaS Metrics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Code2 className="w-5 h-5 text-orange-500" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Manage Projects</h1>
          </div>
          <p className="text-xs text-slate-500">Showcase full-stack applications, UI designs, and open-source software.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Quick Metrics */}
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold">
            <span className="text-orange-400 font-bold">{projects.length}</span>
            <span className="text-slate-500">Total</span>
            <span className="text-slate-700">•</span>
            <span className="text-amber-400 font-bold">{featuredCount}</span>
            <span className="text-slate-500">Featured</span>
            <span className="text-slate-700">•</span>
            <span className="text-emerald-400 font-bold">{completedCount}</span>
            <span className="text-slate-500">Done</span>
          </div>

          <button
            onClick={openAdd}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-xs shadow-lg shadow-orange-500/20 hover:opacity-95 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Project
          </button>
        </div>
      </div>

      {/* Filter, Search & Sorting Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title, tech stack, or description..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                    : 'bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
          >
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="featured">Sort: Featured First</option>
            <option value="title">Sort: Title (A-Z)</option>
            <option value="order">Sort: Display Order</option>
          </select>
        </div>
      </div>

      {/* Grid Display */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 bg-slate-900/60 rounded-3xl border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 border border-dashed border-slate-800 rounded-3xl">
          <Code2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-300">No Projects Found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {searchQuery ? 'No projects match your current filter query.' : 'Click "Add Project" to add your first portfolio project.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured || project.isFeatured;
            return (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900/90 border border-slate-800/80 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-indigo-500/40 transition-all shadow-xl group"
              >
                {/* Image Preview Header */}
                <div className="relative h-48 bg-slate-950 overflow-hidden">
                  <img
                    src={project.thumbnail || project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <button
                      onClick={() => handleQuickToggleFeatured(project)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md transition-all cursor-pointer flex items-center gap-1 ${
                        isFeatured
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-lg shadow-amber-500/10'
                          : 'bg-slate-900/80 text-slate-400 hover:text-amber-300 border border-slate-800'
                      }`}
                      title="Toggle Featured"
                    >
                      <Star className={`w-3 h-3 ${isFeatured ? 'fill-amber-300' : ''}`} />
                      {isFeatured ? 'Featured' : 'Star'}
                    </button>

                    <button
                      onClick={() => handleQuickToggleStatus(project)}
                      className={`px-2 py-1 rounded-full text-[10px] font-bold backdrop-blur-md transition-all cursor-pointer ${
                        project.status === 'Completed'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      }`}
                      title="Toggle Status"
                    >
                      {project.status || 'Completed'}
                    </button>
                  </div>

                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900/80 backdrop-blur-md text-indigo-400 border border-indigo-500/30">
                    {project.category || 'Web App'}
                  </span>
                </div>

                {/* Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-1 group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack Pills */}
                    {project.techStack && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {(Array.isArray(project.techStack) ? project.techStack : project.techStack.split(',')).slice(0, 4).map((tech, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] font-medium text-slate-300">
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer Controls */}
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-800/80">
                    <div className="flex items-center gap-3">
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors" title="GitHub Repo">
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveLink && (
                        <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 transition-colors" title="Live Preview">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setDetailProject(project)}
                        className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-indigo-400 hover:bg-slate-800 transition-colors cursor-pointer"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => openEdit(project)}
                        className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-indigo-400 hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Edit Project"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setItemToDelete(project._id);
                          setDeleteModalOpen(true);
                        }}
                        className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 z-50 max-h-[90vh] overflow-y-auto text-slate-900"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-base font-bold text-slate-900">
                    {editingId ? 'Edit Project' : 'Add New Project'}
                  </h3>
                </div>
                <button onClick={() => setModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Antigravity AI Code Assistant"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    >
                      {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Development Status *
                    </label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    >
                      <option value="Completed">Completed</option>
                      <option value="Ongoing">Ongoing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      name="displayOrder"
                      value={form.displayOrder}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Short Description (Card view) *
                  </label>
                  <input
                    type="text"
                    name="description"
                    required
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Brief 1-line overview for project card..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Long Detailed Description (Project Detail Modal)
                  </label>
                  <textarea
                    rows={4}
                    name="longDescription"
                    value={form.longDescription}
                    onChange={handleChange}
                    placeholder="Detailed architecture summary, problem statement, key features..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Tech Stack (Comma separated)
                  </label>
                  <input
                    type="text"
                    name="techStack"
                    value={form.techStack}
                    onChange={handleChange}
                    placeholder="React, Node.js, MongoDB, Tailwind CSS, AWS"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      GitHub Repository URL
                    </label>
                    <input
                      type="url"
                      name="githubLink"
                      value={form.githubLink}
                      onChange={handleChange}
                      placeholder="https://github.com/..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Live Project URL
                    </label>
                    <input
                      type="url"
                      name="liveLink"
                      value={form.liveLink}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Main Cover / Thumbnail Image *
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      name="thumbnail"
                      required
                      value={form.thumbnail}
                      onChange={handleChange}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                    <label className="px-3 py-2.5 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700 cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      Upload
                      <input type="file" onChange={handleFileUpload} accept="image/*" className="hidden" />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Additional Gallery Images (Comma separated URLs)
                  </label>
                  <input
                    type="text"
                    name="images"
                    value={form.images}
                    onChange={handleChange}
                    placeholder="https://img1.png, https://img2.png"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="featured"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-800 text-amber-500 focus:ring-amber-500"
                  />
                  <label htmlFor="featured" className="text-xs font-semibold text-slate-300 cursor-pointer flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    Mark as Featured Project on Portfolio Homepage
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-xs font-semibold text-white shadow-lg shadow-orange-500/20 hover:opacity-95 disabled:opacity-50"
                  >
                    {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Project'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick View Details Drawer Modal */}
      <AnimatePresence>
        {detailProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailProject(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-6 z-50 max-h-[85vh] overflow-y-auto space-y-5 text-slate-900"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    {detailProject.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 truncate max-w-sm">{detailProject.title}</h3>
                </div>
                <button onClick={() => setDetailProject(null)} className="p-1 text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="h-52 rounded-2xl bg-slate-950 overflow-hidden relative">
                <img src={detailProject.thumbnail || detailProject.imageUrl} alt={detailProject.title} className="w-full h-full object-cover" />
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Overview</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{detailProject.description}</p>
                {detailProject.longDescription && (
                  <p className="text-xs text-slate-700 mt-2 leading-relaxed whitespace-pre-wrap">{detailProject.longDescription}</p>
                )}
              </div>

              {detailProject.techStack && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(detailProject.techStack) ? detailProject.techStack : detailProject.techStack.split(',')).map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  {detailProject.githubLink && (
                    <a href={detailProject.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900">
                      <Github className="w-4 h-4" /> GitHub Code
                    </a>
                  )}
                  {detailProject.liveLink && (
                    <a href={detailProject.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
                </div>

                <button
                  onClick={() => {
                    openEdit(detailProject);
                    setDetailProject(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs transition-colors"
                >
                  Edit Project
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteModalOpen(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-6 text-center z-50 text-slate-900 shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 mx-auto flex items-center justify-center mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Delete Project?</h3>
              <p className="text-xs text-slate-500 mt-1">This action cannot be undone. The project item will be removed.</p>
              <div className="flex items-center justify-center gap-3 mt-6">
                <button
                  onClick={() => setDeleteModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-lg shadow-red-600/20"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
