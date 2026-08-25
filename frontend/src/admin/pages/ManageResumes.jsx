import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Plus, Search, Edit3, Trash2, X, 
  Download, Upload, CheckCircle2, Circle, ExternalLink, ShieldCheck 
} from 'lucide-react';
import toast from 'react-hot-toast';

const emptyForm = { title: "", pdfUrl: "", version: "", isActive: false };

export default function ManageResumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const fetchResumes = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/resumes");
      setResumes(data.resumes || []);
    } catch {
      toast.error("Failed to load resumes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fd = new FormData();
    fd.append("file", file);
    setUploading(true);
    try {
      const { data } = await axios.post("/api/upload", fd);
      setForm((prev) => ({ ...prev, pdfUrl: data.url }));
      toast.success("PDF file uploaded successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || err.response?.data?.error || "PDF upload failed");
    } finally {
      setUploading(false);
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (resume) => {
    setEditingId(resume._id);
    setForm({
      title: resume.title || "",
      pdfUrl: resume.pdfUrl || "",
      version: resume.version || "",
      isActive: resume.isActive || false,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.pdfUrl.trim()) {
      toast.error("Title and PDF URL are required");
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        await axios.put(`/api/resumes/${editingId}`, form);
        toast.success("Resume updated successfully!");
      } else {
        await axios.post("/api/resumes", form);
        toast.success("Resume uploaded successfully!");
      }
      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);
      fetchResumes();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save resume");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSetActive = async (id) => {
    try {
      await axios.put(`/api/resumes/${id}`, { isActive: true });
      toast.success("Active resume updated!");
      fetchResumes();
    } catch {
      toast.error("Failed to activate resume");
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await axios.delete(`/api/resumes/${itemToDelete}`);
      toast.success("Resume deleted successfully");
      setDeleteModalOpen(false);
      setItemToDelete(null);
      fetchResumes();
    } catch {
      toast.error("Failed to delete resume");
    }
  };

  const activeResume = resumes.find(r => r.isActive);

  // Filtered List
  const filteredResumes = resumes.filter((r) => {
    return (
      r.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.version?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-5 h-5 text-orange-500" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Resume & CV Management</h1>
          </div>
          <p className="text-xs text-slate-500">Upload PDF versions, monitor download counts, and set active resume for recruiters.</p>
        </div>

        <div className="flex items-center gap-3">
          {activeResume && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Active: {activeResume.title}</span>
            </div>
          )}

          <button
            onClick={openAdd}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-xs shadow-lg shadow-orange-500/20 hover:opacity-95 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Upload New Resume
          </button>
        </div>
      </div>

      {/* Toolbar Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search resume title or version..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
        />
      </div>

      {/* Resumes Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-48 bg-slate-900/60 rounded-3xl border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : filteredResumes.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 border border-dashed border-slate-800 rounded-3xl">
          <FileText className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-300">No Resumes Found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            {searchQuery ? 'No resumes match your search query.' : 'Click "Upload New Resume" to store your CV.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResumes.map((resume) => (
            <motion.div
              key={resume._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`bg-slate-900/90 border rounded-3xl p-6 flex flex-col justify-between transition-all shadow-xl relative group ${
                resume.isActive
                  ? 'border-emerald-500/50 shadow-emerald-500/5'
                  : 'border-slate-800/80 hover:border-orange-500/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400">
                    <FileText className="w-6 h-6" />
                  </div>

                  {resume.isActive ? (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Active Resume
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSetActive(resume._id)}
                      className="px-3 py-1 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 hover:text-emerald-400 border border-slate-700 transition-colors cursor-pointer"
                    >
                      Make Active
                    </button>
                  )}
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
                  {resume.title}
                </h3>
                
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-2 font-medium">
                  {resume.version && (
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">
                      {resume.version}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-slate-500">
                    <Download className="w-3.5 h-3.5 text-orange-400" />
                    {resume.downloadCount || 0} downloads
                  </span>
                </div>
              </div>

              {/* Footer Links & Actions */}
              <div className="flex items-center justify-between pt-4 mt-6 border-t border-slate-800/80">
                <a
                  href={resume.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors"
                >
                  Preview PDF <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEdit(resume)}
                    className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-indigo-400 hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Edit Resume"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setItemToDelete(resume._id);
                      setDeleteModalOpen(true);
                    }}
                    className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                    title="Delete Resume"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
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
              className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 z-50 text-slate-900"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-400" />
                  <h3 className="text-base font-bold text-slate-900">
                    {editingId ? 'Edit Resume' : 'Upload New Resume'}
                  </h3>
                </div>
                <button onClick={() => setModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Resume Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Yashwani Kushwaha - Full Stack Resume 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Version Tag
                  </label>
                  <input
                    type="text"
                    name="version"
                    value={form.version}
                    onChange={handleChange}
                    placeholder="e.g. v2.4 (React & Node focus)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    PDF File Upload / Direct Link *
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      name="pdfUrl"
                      required
                      value={form.pdfUrl}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                    <label className="px-3 py-2.5 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700 cursor-pointer flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      {uploading ? 'Uploading...' : 'Browse'}
                      <input type="file" onChange={handleFileUpload} accept=".pdf" className="hidden" />
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    checked={form.isActive}
                    onChange={handleChange}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-800 text-emerald-600 focus:ring-emerald-500"
                  />
                  <label htmlFor="isActive" className="text-xs font-semibold text-slate-300 cursor-pointer">
                    Set as Active Resume for Public Downloads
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
                    {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Save Resume'}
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
              <h3 className="text-base font-bold text-slate-900">Delete Resume?</h3>
              <p className="text-xs text-slate-400 mt-1">This action cannot be undone. The PDF link will be removed.</p>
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
