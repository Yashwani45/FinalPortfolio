import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Users, Code2, Award, Briefcase, FileText, 
  BookOpen, Inbox, Eye, Download, CheckCircle2, Clock, 
  ArrowUpRight, Monitor, Smartphone, Tablet, Plus, Sparkles,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
  const [counts, setCounts] = useState({
    projects: 0,
    skills: 0,
    certificates: 0,
    experiences: 0,
    achievements: 0,
    blogs: 0,
    resumes: 0,
    messages: 0,
    unreadMessages: 0,
    resumeDownloads: 0,
    totalPageViews: 0,
    totalUniqueVisitors: 0,
  });

  const [timeline, setTimeline] = useState([]);
  const [devices, setDevices] = useState({});
  const [recentProjects, setRecentProjects] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/analytics/dashboard');
        if (data) {
          setCounts({
            projects: data.counts?.projects || 0,
            skills: data.counts?.skills || 0,
            certificates: data.counts?.certificates || 0,
            experiences: data.counts?.experiences || 0,
            achievements: data.counts?.achievements || 0,
            blogs: data.counts?.blogs || 0,
            resumes: data.counts?.resumes || 0,
            messages: data.counts?.messages || 0,
            unreadMessages: data.counts?.unreadMessages || 0,
            resumeDownloads: data.counts?.resumeDownloads || 0,
            totalPageViews: data.counts?.totalPageViews || 0,
            totalUniqueVisitors: data.counts?.totalUniqueVisitors || 0,
          });

          setTimeline(data.timeline || []);
          setDevices(data.devices || {});
          setRecentProjects(data.recentProjects || []);
          setRecentMessages(data.recentMessages || []);
        }
      } catch (err) {
        console.error('Failed to load dashboard summary:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const devicePieData = [
    { name: 'Desktop', value: devices.Desktop || 0, color: '#f97316' },
    { name: 'Mobile', value: devices.Mobile || 0, color: '#a855f7' },
    { name: 'Tablet', value: devices.Tablet || 0, color: '#eab308' },
  ];

  const metricCards = [
    { 
      name: 'Total Page Views', 
      value: counts.totalPageViews, 
      change: 'All-time views', 
      icon: Eye, 
      borderColor: 'border-orange-200',
      iconColor: 'text-orange-600 bg-orange-50',
      link: '/admin/dashboard'
    },
    { 
      name: 'Unique Visitors', 
      value: counts.totalUniqueVisitors, 
      change: 'All-time visitors', 
      icon: Users, 
      borderColor: 'border-purple-200',
      iconColor: 'text-purple-600 bg-purple-50',
      link: '/admin/dashboard'
    },
    { 
      name: 'Total Projects', 
      value: counts.projects, 
      change: 'Active portfolio', 
      icon: Code2, 
      borderColor: 'border-slate-200',
      iconColor: 'text-slate-700 bg-slate-100',
      link: '/admin/projects'
    },
    { 
      name: 'Blogs & Articles', 
      value: counts.blogs, 
      change: 'Published CMS', 
      icon: BookOpen, 
      borderColor: 'border-emerald-200',
      iconColor: 'text-emerald-600 bg-emerald-50',
      link: '/admin/blogs'
    },
    { 
      name: 'Certificates', 
      value: counts.certificates, 
      change: 'Verified credentials', 
      icon: Award, 
      borderColor: 'border-amber-200',
      iconColor: 'text-amber-600 bg-amber-50',
      link: '/admin/certificates'
    },
    { 
      name: 'Work Experience', 
      value: counts.experiences, 
      change: 'Positions & internships', 
      icon: Briefcase, 
      borderColor: 'border-rose-200',
      iconColor: 'text-rose-600 bg-rose-50',
      link: '/admin/experiences'
    },
    { 
      name: 'Resume Downloads', 
      value: counts.resumeDownloads, 
      change: 'Total downloads', 
      icon: Download, 
      borderColor: 'border-amber-200',
      iconColor: 'text-amber-600 bg-amber-50',
      link: '/admin/resumes'
    },
    { 
      name: 'Contact Inquiries', 
      value: counts.messages, 
      change: `${counts.unreadMessages} unreplied`, 
      icon: Inbox, 
      borderColor: 'border-orange-200',
      iconColor: 'text-orange-600 bg-orange-50',
      link: '/admin/messages',
      alert: counts.unreadMessages > 0
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 font-sans">
      
      {/* Hero Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-white border border-slate-200/80 p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-200/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
      >
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Product CMS Dashboard</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Welcome back, Yashwani<span className="text-orange-500">.</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium leading-relaxed">
            Monitor real-time portfolio traffic telemetry, manage projects catalog, and view contact inquiries.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3 z-10">
          <Link
            to="/admin/projects"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" /> Add Project
          </Link>

          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 font-bold text-xs transition-all"
          >
            <ArrowUpRight className="w-4 h-4" /> View Site
          </a>
        </div>
      </motion.div>

      {/* 8 Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
            >
              <Link
                to={card.link}
                className={`block bg-white border ${card.borderColor} p-5 rounded-2xl hover:border-orange-500/60 hover:shadow-xl shadow-sm transition-all duration-300 relative group overflow-hidden`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 truncate">{card.name}</span>
                  <div className={`p-2 rounded-xl ${card.iconColor} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="mt-3">
                  <div className="text-2xl font-black text-slate-900 group-hover:text-orange-600 transition-colors">
                    {card.value}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 mt-1 block">
                    {card.change}
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Telemetry Visualizations Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Area Chart: Visitor Traffic */}
        <div className="lg:col-span-8 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xl shadow-slate-200/40 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-orange-500" />
                Portfolio Visitors & Page Views Telemetry
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">14-day real-time page traffic analysis</p>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-orange-600">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> Page Views ({counts.totalPageViews})
              </span>
              <span className="flex items-center gap-1.5 text-purple-600">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Visitors ({counts.totalUniqueVisitors})
              </span>
            </div>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeline}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '11px', color: '#0f172a' }}
                />
                <Area type="monotone" dataKey="views" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
                <Area type="monotone" dataKey="visitors" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart: Device Distribution */}
        <div className="lg:col-span-4 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xl shadow-slate-200/40 flex flex-col justify-between">
          <div className="pb-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Monitor className="w-4 h-4 text-orange-500" />
              Device Distribution
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Desktop vs Mobile vs Tablet breakdown</p>
          </div>

          <div className="h-44 w-full flex items-center justify-center my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={devicePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {devicePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', fontSize: '11px', color: '#0f172a' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            {devicePieData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-2 text-slate-700">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  {d.name}
                </span>
                <span className="text-slate-900 font-bold">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Projects & Messages Inbox Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Projects Table */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xl shadow-slate-200/40">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-orange-500" />
              Recent Portfolio Projects
            </h3>
            <Link to="/admin/projects" className="text-xs font-bold text-orange-600 hover:underline">
              Manage All ({recentProjects.length}) →
            </Link>
          </div>

          <div className="space-y-3">
            {recentProjects.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No projects recorded yet.</p>
            ) : (
              recentProjects.map((p) => (
                <div key={p._id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/70">
                  <div className="flex items-center gap-3">
                    <img src={p.thumbnail || p.imageUrl} alt={p.title} className="w-10 h-10 rounded-xl object-cover border border-slate-200" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{p.title}</h4>
                      <span className="text-[10px] font-semibold text-slate-500">{p.category}</span>
                    </div>
                  </div>

                  <Link to="/admin/projects" className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900">
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Inquiries Inbox */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 p-6 rounded-3xl shadow-xl shadow-slate-200/40">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Inbox className="w-4 h-4 text-orange-500" />
              Recent Inquiries Inbox
            </h3>
            <Link to="/admin/messages" className="text-xs font-bold text-orange-600 hover:underline">
              View Inbox →
            </Link>
          </div>

          <div className="space-y-3">
            {recentMessages.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No inquiry messages received yet.</p>
            ) : (
              recentMessages.map((msg) => (
                <Link key={msg._id} to="/admin/messages" className="block p-3 rounded-2xl bg-slate-50 border border-slate-200/70 hover:border-orange-500/40 transition-colors">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>{msg.firstName} {msg.lastName}</span>
                    <span className="text-[10px] text-slate-400 font-normal">{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-slate-600 truncate mt-1">{msg.subject}</p>
                </Link>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
