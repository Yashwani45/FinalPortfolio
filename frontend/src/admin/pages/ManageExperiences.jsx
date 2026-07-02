import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Briefcase,
  Loader2,
  ExternalLink,
} from "lucide-react";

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
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const { data } = await axios.get("/api/experiences");
      setExperiences(data);
    } catch {
      toast.error("Failed to load experiences");
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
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
    setShowModal(true);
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

    setSaving(true);
    const payload = {
      ...form,
      technologies: form.technologies
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await axios.put(`/api/experiences/${editingId}`, payload);
        toast.success("Experience updated");
      } else {
        await axios.post("/api/experiences", payload);
        toast.success("Experience added");
      }
      setShowModal(false);
      fetchExperiences();
    } catch {
      toast.error("Failed to save experience");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this experience?")) return;
    try {
      await axios.delete(`/api/experiences/${id}`);
      toast.success("Experience deleted");
      fetchExperiences();
    } catch {
      toast.error("Failed to delete experience");
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 text-sm rounded-xl border border-slate-800 bg-slate-950/50 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Experiences</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your work & internship experiences
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-colors"
        >
          <Plus size={16} />
          Add New
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="animate-spin text-indigo-400" size={28} />
        </div>
      )}

      {/* Empty state */}
      {!loading && experiences.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          <Briefcase size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-sm">No experiences yet. Add your first one!</p>
        </div>
      )}

      {/* Card list */}
      {!loading && experiences.length > 0 && (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-start gap-4"
            >
              {/* Logo */}
              {exp.companyLogo && (
                <img
                  src={exp.companyLogo}
                  alt={exp.companyName}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-800 shrink-0"
                />
              )}

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold truncate">
                  {exp.companyName}
                </h3>
                <p className="text-sm text-indigo-400 mt-0.5">{exp.role}</p>
                <p className="text-xs text-slate-500 mt-1">{exp.duration}</p>

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Links row */}
                <div className="flex gap-3 mt-3">
                  {exp.offerLetterUrl && (
                    <a
                      href={exp.offerLetterUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-indigo-400 transition-colors"
                    >
                      <ExternalLink size={12} /> Offer Letter
                    </a>
                  )}
                  {exp.completionCertificateUrl && (
                    <a
                      href={exp.completionCertificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-indigo-400 transition-colors"
                    >
                      <ExternalLink size={12} /> Certificate
                    </a>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => openEdit(exp)}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                  title="Edit"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => handleDelete(exp._id)}
                  className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                  title="Delete"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold">
                {editingId ? "Edit Experience" : "Add Experience"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Company Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Acme Inc."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Company Logo URL
                  </label>
                  <input
                    name="companyLogo"
                    value={form.companyLogo}
                    onChange={handleChange}
                    placeholder="https://..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Role <span className="text-red-400">*</span>
                  </label>
                  <input
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    placeholder="Frontend Developer Intern"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Duration
                  </label>
                  <input
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder="Oct 2025 - Nov 2025"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your responsibilities and contributions..."
                  className={inputClass + " resize-none"}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Technologies{" "}
                  <span className="text-slate-600">(comma-separated)</span>
                </label>
                <input
                  name="technologies"
                  value={form.technologies}
                  onChange={handleChange}
                  placeholder="React, Node.js, MongoDB"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Offer Letter URL{" "}
                    <span className="text-slate-600">(optional)</span>
                  </label>
                  <input
                    name="offerLetterUrl"
                    value={form.offerLetterUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Completion Certificate URL{" "}
                    <span className="text-slate-600">(optional)</span>
                  </label>
                  <input
                    name="completionCertificateUrl"
                    value={form.completionCertificateUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 text-sm font-medium rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 transition-colors"
                >
                  {saving && <Loader2 size={14} className="animate-spin" />}
                  {editingId ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
