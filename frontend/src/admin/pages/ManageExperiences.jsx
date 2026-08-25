import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, Plus, Search, Edit3, Trash2, X, 
  ExternalLink, Calendar, Building2, CheckCircle2, FileText 
} from 'lucide-react';
import toast from 'react-hot-toast';

const emptyForm = {
  companyName: "",
  companyLogo: "",
  role: "",
  duration: "",
  description: "",
  technologies: "",
  offerLetterUrl: "",
  completionCertificateUrl: "",
};

export default function ManageExperiences() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/experiences");
      setExperiences(data.experiences || []);
    } catch {
      toast.error("Failed to load experiences");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (exp) => {
    setEditingId(exp._id);
    setForm({
      companyName: exp.companyName || "",
      companyLogo: exp.companyLogo || "",
      role: exp.role || "",
      duration: exp.duration || "",
      description: exp.description || "",
      technologies: Array.isArray(exp.technologies)
        ? exp.technologies.join(", ")
        : exp.technologies || "",
      offerLetterUrl: exp.offerLetterUrl || "",
      completionCertificateUrl: exp.completionCertificateUrl || "",
    });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.companyName.trim() || !form.role.trim()) {
      toast.error("Company name and role are required");
      return;
    }

    setSubmitting(true);
    const payload = {
      ...form,
      technologies: typeof form.technologies === "string"
        ? form.technologies.split(",").map((t) => t.trim()).filter(Boolean)
        : form.technologies,
    };

    try {
      if (editingId) {
        await axios.put(`/api/experiences/${editingId}`, payload);
        toast.success("Experience updated successfully!");
      } else {
        await axios.post("/api/experiences", payload);
        toast.success("Experience added successfully!");
      }
      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
      fetchExperiences();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save experience");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await axios.delete(`/api/experiences/${itemToDelete}`);
      toast.success("Experience deleted successfully");
      setDeleteModalOpen(false);
      setItemToDelete(null);
      fetchExperiences();
    } catch {
      toast.error("Failed to delete experience");
    }
  };

  // Filtered list
  const filteredExperiences = experiences.filter((exp) => {
    return (
      exp.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.role?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Briefcase className="w-5 h-5 text-orange-500" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Work Experience & Internships</h1>
          </div>
          <p className="text-xs text-slate-500">Manage career positions, internship roles, and professional achievements.</p>
        </div>

        <button
          onClick={openAdd}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-xs shadow-lg shadow-orange-500/20 hover:opacity-95 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      {/* Toolbar Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search role title, description, or technologies..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
        />
      </div>

      {/* Experience List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-40 bg-slate-900/60 rounded-3xl border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : filteredExperiences.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 border border-dashed border-slate-800 rounded-3xl">
          <Briefcase className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-300">No Experiences Found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {searchQuery ? 'No experience records match your search.' : 'Click "Add Experience" to add your first work history entry.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredExperiences.map((exp) => (
            <motion.div
              key={exp._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/90 border border-slate-800/80 p-6 rounded-3xl hover:border-amber-500/40 transition-all shadow-xl group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  {exp.companyLogo ? (
                    <img
                      src={exp.companyLogo}
                      alt={exp.companyName}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-800 bg-slate-950 p-1 flex-shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-base flex-shrink-0">
                      <Building2 className="w-6 h-6" />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                        {exp.role}
                      </h3>
                      <span className="text-xs text-slate-500 font-semibold">• {exp.companyName}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-amber-400/90 font-medium mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.duration || '2025 - Present'}</span>
                    </div>

                    <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-3xl">
                      {exp.description}
                    </p>

                    {/* Technologies Used */}
                    {exp.technologies && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {(Array.isArray(exp.technologies) ? exp.technologies : exp.technologies.split(',')).map((tech, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-[11px] font-medium text-slate-300">
                            {tech.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-800">
                  <div className="flex items-center gap-2">
                    {exp.offerLetterUrl && (
                      <a href={exp.offerLetterUrl} target="_blank" rel="noreferrer" className="text-xs font-semibold text-slate-400 hover:text-amber-400 flex items-center gap-1">
                        Offer Letter <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {exp.completionCertificateUrl && (
                      <a href={exp.completionCertificateUrl} target="_blank" rel="noreferrer" className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1">
                        Certificate <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(exp)}
                      className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-indigo-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Edit Experience"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        setItemToDelete(exp._id);
                        setDeleteModalOpen(true);
                      }}
                      className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      title="Delete Experience"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal Form */}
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
              className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 z-50 max-h-[90vh] overflow-y-auto text-slate-900"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-amber-400" />
                  <h3 className="text-base font-bold text-slate-900">
                    {editingId ? 'Edit Experience' : 'Add New Experience'}
                  </h3>
                </div>
                <button onClick={() => setModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Role Title *
                    </label>
                    <input
                      type="text"
                      name="role"
                      required
                      value={form.role}
                      onChange={handleChange}
                      placeholder="e.g. Software Engineer Intern"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Google / Tech Firm"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Duration / Period
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={form.duration}
                      onChange={handleChange}
                      placeholder="e.g. Jan 2025 - Present"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Company Logo URL
                    </label>
                    <input
                      type="url"
                      name="companyLogo"
                      value={form.companyLogo}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Role Responsibilities & Achievements
                  </label>
                  <textarea
                    rows={4}
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe key projects, architectural contributions, and team deliverables..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Technologies Used (Comma separated)
                  </label>
                  <input
                    type="text"
                    name="technologies"
                    value={form.technologies}
                    onChange={handleChange}
                    placeholder="React, Node.js, Express, MongoDB, AWS"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Offer Letter URL
                    </label>
                    <input
                      type="url"
                      name="offerLetterUrl"
                      value={form.offerLetterUrl}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Completion Certificate URL
                    </label>
                    <input
                      type="url"
                      name="completionCertificateUrl"
                      value={form.completionCertificateUrl}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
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
                    {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Create Experience'}
                  </button>
                </div>
              </form>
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
              <h3 className="text-base font-bold text-slate-900">Delete Experience?</h3>
              <p className="text-xs text-slate-400 mt-1">This action cannot be undone. The work experience record will be removed.</p>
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
