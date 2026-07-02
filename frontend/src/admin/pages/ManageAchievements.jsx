import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Trophy,
  Loader2,
  ExternalLink,
  Calendar,
} from "lucide-react";

const CATEGORIES = [
  "Competitive Programming",
  "Research Work",
  "Hackathon",
  "Open Source",
  "Awards",
  "General",
];

const categoryColors = {
  "Competitive Programming": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "Research Work": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Hackathon: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "Open Source": "bg-green-500/10 text-green-400 border-green-500/20",
  Awards: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  General: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

const emptyForm = {
  title: "",
  description: "",
  date: "",
  category: "General",
  imageUrl: "",
  link: "",
};

export default function ManageAchievements() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchAchievements();
  }, []);

  const fetchAchievements = async () => {
    try {
      const { data } = await axios.get("/api/achievements");
      setAchievements(data);
    } catch {
      toast.error("Failed to load achievements");
    } finally {
      setLoading(false);
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      description: item.description || "",
      date: item.date ? item.date.slice(0, 10) : "",
      category: item.category || "General",
      imageUrl: item.imageUrl || "",
      link: item.link || "",
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await axios.put(`/api/achievements/${editingId}`, form);
        toast.success("Achievement updated");
      } else {
        await axios.post("/api/achievements", form);
        toast.success("Achievement added");
      }
      setShowModal(false);
      fetchAchievements();
    } catch {
      toast.error("Failed to save achievement");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this achievement?")) return;
    try {
      await axios.delete(`/api/achievements/${id}`);
      toast.success("Achievement deleted");
      fetchAchievements();
    } catch {
      toast.error("Failed to delete achievement");
    }
  };

  const formatDate = (d) => {
    if (!d) return "";
    return new Date(d).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const inputClass =
    "w-full px-4 py-2.5 text-sm rounded-xl border border-slate-800 bg-slate-950/50 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Achievements</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your awards, hackathons & milestones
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
      {!loading && achievements.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          <Trophy size={40} className="mx-auto mb-3 opacity-40" />
          <p className="text-sm">No achievements yet. Add your first one!</p>
        </div>
      )}

      {/* Card grid */}
      {!loading && achievements.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item) => (
            <div
              key={item._id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Image */}
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-36 object-cover"
                />
              )}

              <div className="p-5 flex flex-col flex-1">
                {/* Category + date */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-2.5 py-0.5 text-[11px] font-medium rounded-full border ${
                      categoryColors[item.category] ||
                      categoryColors["General"]
                    }`}
                  >
                    {item.category}
                  </span>
                  {item.date && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Calendar size={11} />
                      {formatDate(item.date)}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-sm font-semibold leading-snug mb-1.5 line-clamp-2">
                  {item.title}
                </h3>

                {/* Description preview */}
                {item.description && (
                  <p className="text-xs text-slate-400 line-clamp-3 mb-4">
                    {item.description}
                  </p>
                )}

                <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-800">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      <ExternalLink size={12} /> View
                    </a>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(item)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold">
                {editingId ? "Edit Achievement" : "Add Achievement"}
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
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Title <span className="text-red-400">*</span>
                </label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="1st Place in XYZ Hackathon"
                  className={inputClass}
                />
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
                  placeholder="Describe your achievement..."
                  className={inputClass + " resize-none"}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">
                    Category
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Image URL{" "}
                  <span className="text-slate-600">(optional)</span>
                </label>
                <input
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">
                  Link <span className="text-slate-600">(optional)</span>
                </label>
                <input
                  name="link"
                  value={form.link}
                  onChange={handleChange}
                  placeholder="https://..."
                  className={inputClass}
                />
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
