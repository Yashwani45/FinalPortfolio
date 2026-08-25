import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, User, Share2, Globe, Palette, Save, 
  CheckCircle2, RefreshCw, AlertCircle, Image as ImageIcon 
} from 'lucide-react';
import toast from 'react-hot-toast';

const ManageSettings = () => {
  const [activeTab, setActiveTab] = useState('hero');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [settings, setSettings] = useState({
    homepage: {
      heroTitle: "Hi, I'm Yashwani Kushwaha",
      heroSubtitle: "Full Stack Developer",
      aboutMeText: "",
      cgpa: 8.56,
      profileImage: ""
    },
    socialLinks: {
      github: "https://github.com/Yashwani45",
      linkedin: "https://www.linkedin.com/in/yashwani-kushwaha-3942842a5",
      leetcode: "",
      geeksforgeeks: "",
      codechef: "",
      codeforces: "",
      email: "yashwanikushwaha1@gmail.com",
      instagram: ""
    },
    seo: {
      siteTitle: "Yashwani Kushwaha | Portfolio",
      metaDescription: "Professional portfolio of Yashwani Kushwaha, CSE Student & Full Stack Developer.",
      keywords: ["Yashwani Kushwaha", "B.Tech CSE", "Full Stack Developer"],
      ogImage: "",
      robotsText: "User-agent: *\nAllow: /"
    },
    theme: {
      primaryColor: "#6366f1",
      accentColor: "#ec4899",
      announcementText: "",
      darkModeByDefault: true
    }
  });

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/settings');
      if (res.data?.settings) {
        setSettings(prev => ({
          homepage: { ...prev.homepage, ...res.data.settings.homepage },
          socialLinks: { ...prev.socialLinks, ...res.data.settings.socialLinks },
          seo: { 
            ...prev.seo, 
            ...res.data.settings.seo,
            keywords: Array.isArray(res.data.settings.seo?.keywords) 
              ? res.data.settings.seo.keywords 
              : prev.seo.keywords
          },
          theme: { ...prev.theme, ...res.data.settings.theme }
        }));
      }
    } catch (err) {
      toast.error('Failed to load system settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await axios.put('/api/settings', settings);
      toast.success('System settings updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: 'hero', name: 'Hero & Profile', icon: User },
    { id: 'social', name: 'Social & Coding Links', icon: Share2 },
    { id: 'seo', name: 'SEO & Search Meta', icon: Globe },
    { id: 'theme', name: 'Theme & Announcement', icon: Palette },
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Settings className="w-5 h-5 text-orange-500" />
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">System Settings & Configuration</h1>
          </div>
          <p className="text-xs text-slate-500">Configure global website metadata, hero bio, social URLs, and theme banners.</p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-xs shadow-lg shadow-orange-500/20 hover:opacity-95 transition-all cursor-pointer disabled:opacity-50"
        >
          <Save className={`w-4 h-4 ${saving ? 'animate-spin' : ''}`} />
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 border-b border-slate-800">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.name}
            </button>
          );
        })}
      </div>

      {/* Settings Tab Forms */}
      {loading ? (
        <div className="h-64 bg-slate-100 rounded-3xl border border-slate-200 animate-pulse" />
      ) : (
        <form onSubmit={handleSave} className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xl shadow-slate-200/40 space-y-6 text-slate-900">
          
          {/* TAB 1: HERO & PROFILE */}
          {activeTab === 'hero' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-3">
                Homepage Hero & Bio Content
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Hero Main Headline Title
                  </label>
                  <input
                    type="text"
                    value={settings.homepage.heroTitle}
                    onChange={(e) => setSettings({
                      ...settings,
                      homepage: { ...settings.homepage, heroTitle: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Hero Subtitle / Tagline
                  </label>
                  <input
                    type="text"
                    value={settings.homepage.heroSubtitle}
                    onChange={(e) => setSettings({
                      ...settings,
                      homepage: { ...settings.homepage, heroSubtitle: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    CGPA Score
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={settings.homepage.cgpa}
                    onChange={(e) => setSettings({
                      ...settings,
                      homepage: { ...settings.homepage, cgpa: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Profile Avatar Image URL
                  </label>
                  <input
                    type="url"
                    value={settings.homepage.profileImage}
                    onChange={(e) => setSettings({
                      ...settings,
                      homepage: { ...settings.homepage, profileImage: e.target.value }
                    })}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  About Me Detailed Paragraph
                </label>
                <textarea
                  rows={5}
                  value={settings.homepage.aboutMeText}
                  onChange={(e) => setSettings({
                    ...settings,
                    homepage: { ...settings.homepage, aboutMeText: e.target.value }
                  })}
                  placeholder="Write a concise overview of your background, technical focus, and aspirations..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                />
              </div>
            </motion.div>
          )}

          {/* TAB 2: SOCIAL & CODING LINKS */}
          {activeTab === 'social' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-3">
                Social Profiles & Competitive Programming Handles
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    GitHub Profile URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks.github}
                    onChange={(e) => setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, github: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks.linkedin}
                    onChange={(e) => setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, linkedin: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    LeetCode Profile URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks.leetcode}
                    onChange={(e) => setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, leetcode: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    GeeksForGeeks Profile URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks.geeksforgeeks}
                    onChange={(e) => setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, geeksforgeeks: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Public Contact Email
                  </label>
                  <input
                    type="email"
                    value={settings.socialLinks.email}
                    onChange={(e) => setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, email: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Instagram Profile URL
                  </label>
                  <input
                    type="url"
                    value={settings.socialLinks.instagram}
                    onChange={(e) => setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, instagram: e.target.value }
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: SEO & SEARCH META */}
          {activeTab === 'seo' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-3">
                SEO & OpenGraph Meta Settings
              </h3>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Default Site Title
                </label>
                <input
                  type="text"
                  value={settings.seo.siteTitle}
                  onChange={(e) => setSettings({
                    ...settings,
                    seo: { ...settings.seo, siteTitle: e.target.value }
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Meta Description
                </label>
                <textarea
                  rows={3}
                  value={settings.seo.metaDescription}
                  onChange={(e) => setSettings({
                    ...settings,
                    seo: { ...settings.seo, metaDescription: e.target.value }
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Keywords (Comma separated)
                </label>
                <input
                  type="text"
                  value={Array.isArray(settings.seo.keywords) ? settings.seo.keywords.join(', ') : settings.seo.keywords}
                  onChange={(e) => setSettings({
                    ...settings,
                    seo: { ...settings.seo, keywords: e.target.value.split(',').map(k => k.trim()) }
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                />
              </div>
            </motion.div>
          )}

          {/* TAB 4: THEME & ANNOUNCEMENT */}
          {activeTab === 'theme' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-3">
                Theme Colors & Global Announcement Banner
              </h3>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Global Announcement Banner Text
                </label>
                <input
                  type="text"
                  value={settings.theme.announcementText}
                  onChange={(e) => setSettings({
                    ...settings,
                    theme: { ...settings.theme, announcementText: e.target.value }
                  })}
                  placeholder="e.g. 🚀 Available for Software Engineer Roles in 2026!"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                />
                <p className="text-[10px] text-slate-500 mt-1">Leave blank to hide the top announcement banner on the public site.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Primary Brand Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settings.theme.primaryColor}
                      onChange={(e) => setSettings({
                        ...settings,
                        theme: { ...settings.theme, primaryColor: e.target.value }
                      })}
                      className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.theme.primaryColor}
                      onChange={(e) => setSettings({
                        ...settings,
                        theme: { ...settings.theme, primaryColor: e.target.value }
                      })}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Accent Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settings.theme.accentColor}
                      onChange={(e) => setSettings({
                        ...settings,
                        theme: { ...settings.theme, accentColor: e.target.value }
                      })}
                      className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings.theme.accentColor}
                      onChange={(e) => setSettings({
                        ...settings,
                        theme: { ...settings.theme, accentColor: e.target.value }
                      })}
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div className="flex items-center justify-end pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-xs shadow-lg shadow-orange-500/20 hover:opacity-95 transition-all cursor-pointer disabled:opacity-50"
            >
              <Save className={`w-4 h-4 ${saving ? 'animate-spin' : ''}`} />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>

        </form>
      )}

    </div>
  );
};

export default ManageSettings;
