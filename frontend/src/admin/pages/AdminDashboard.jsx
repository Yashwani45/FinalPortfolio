import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  PieChart, Pie, Cell, Legend, BarChart, Bar 
} from 'recharts';
import { 
  Users, Eye, Code, Award, BookOpen, Download, Mail, 
  TrendingUp, Monitor, Smartphone, Tablet 
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentMessages, setRecentMessages] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/api/analytics/dashboard');
        if (res.data) {
          setStats(res.data);
        }
        
        // Also fetch recent messages for quick display
        const msgRes = await axios.get('/api/contact/messages');
        if (msgRes.data?.messages) {
          setRecentMessages(msgRes.data.messages.slice(0, 4));
        }
      } catch (err) {
        console.error('Failed to load dashboard statistics:', err);
        toast.error('Failed to retrieve analytics data.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading || !stats) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-semibold text-slate-500">Compiling database analytics...</span>
      </div>
    );
  }

  const { counts, devices, timeline } = stats;

  // Format device data for Pie chart
  const devicePieData = [
    { name: 'Desktop', value: devices.Desktop || 0, color: '#6366f1', icon: Monitor },
    { name: 'Mobile', value: devices.Mobile || 0, color: '#ec4899', icon: Smartphone },
    { name: 'Tablet', value: devices.Tablet || 0, color: '#3b82f6', icon: Tablet },
  ].filter(d => d.value > 0);

  // Fallback if no device traffic recorded yet
  const displayPieData = devicePieData.length > 0 ? devicePieData : [
    { name: 'No Data', value: 1, color: '#334155' }
  ];

  const cards = [
    { name: 'Total Page Views', value: counts.totalPageViews, icon: Eye, color: 'text-indigo-400 bg-indigo-500/10' },
    { name: 'Unique Visitors', value: counts.totalUniqueVisitors, icon: Users, color: 'text-pink-400 bg-pink-500/10' },
    { name: 'Resume Downloads', value: counts.resumeDownloads, icon: Download, color: 'text-emerald-400 bg-emerald-500/10' },
    { name: 'Unread Messages', value: counts.unreadMessages, icon: Mail, color: 'text-amber-400 bg-amber-500/10', alert: counts.unreadMessages > 0 },
    { name: 'Projects Managed', value: counts.projects, icon: Code, color: 'text-blue-400 bg-blue-500/10' },
    { name: 'Certificates Seeding', value: counts.certificates, icon: Award, color: 'text-cyan-400 bg-cyan-500/10' },
  ];

  return (
    <div className="space-y-10">
      
      {/* Upper header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight">Analytics Dashboard</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time visitor telemetry, file downloads, and resource metrics</p>
      </div>

      {/* Numerical Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.name} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all relative">
              {c.alert && (
                <span className="absolute top-3 right-3 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
              )}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.color}`}>
                <Icon className="w-4.5 h-4.5" />
              </div>
              <div className="mt-4">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{c.name}</div>
                <div className="text-xl font-black mt-1">{c.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Timeline views area chart */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-sm font-bold tracking-wider uppercase text-slate-400 mb-6 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-indigo-500" />
            Visitor History (Last 14 Days)
          </h3>
          
          <div className="h-[280px] w-full">
            {timeline.length === 0 ? (
              <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                No visitor traffic recorded yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timeline}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="date" 
                    stroke="#475569" 
                    fontSize={10} 
                    tickFormatter={(str) => str.split('-').slice(1).join('/')}
                  />
                  <YAxis stroke="#475569" fontSize={10} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', fontSize: '12px', borderRadius: '8px' }}
                  />
                  <Area type="monotone" dataKey="views" name="Page Views" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
                  <Area type="monotone" dataKey="visitors" name="Unique Visitors" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Device type distribution pie chart */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
          <h3 className="text-sm font-bold tracking-wider uppercase text-slate-400 mb-4">
            Device Distribution
          </h3>

          <div className="h-[200px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={displayPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {displayPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc', fontSize: '11px', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Custom Legends list */}
          <div className="space-y-2.5 mt-4 border-t border-slate-800/80 pt-4">
            {devicePieData.map((d) => {
              const DevIcon = d.icon;
              return (
                <div key={d.name} className="flex items-center justify-between text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                    <DevIcon className="w-4 h-4 text-slate-400" />
                    <span>{d.name}</span>
                  </div>
                  <span className="text-slate-400">{d.value} view{d.value > 1 ? 's' : ''}</span>
                </div>
              );
            })}
            {devicePieData.length === 0 && (
              <div className="text-center text-xs text-slate-500">No device logs available.</div>
            )}
          </div>
        </div>

      </div>

      {/* Lower section: Recent Messages */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold tracking-wider uppercase text-slate-400 flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-indigo-500" />
            Recent Inbox Messages
          </h3>
          <a href="/admin/messages" className="text-xs font-bold text-indigo-500 hover:text-indigo-400">View All Message Folder</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentMessages.length === 0 ? (
            <div className="col-span-2 text-center text-slate-500 text-xs py-6">
              Your inbox is clean! No messages received yet.
            </div>
          ) : (
            recentMessages.map((msg) => (
              <div 
                key={msg._id} 
                className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                  msg.isReplied 
                    ? 'border-slate-800/60 bg-slate-950/20 text-slate-400' 
                    : 'border-indigo-500/20 bg-indigo-500/5 text-slate-200'
                }`}
              >
                <div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold">{msg.firstName} {msg.lastName} ({msg.email})</span>
                    <span className="text-slate-500">{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h4 className="text-xs font-black mt-2">{msg.subject}</h4>
                  <p className="text-xs text-slate-450 line-clamp-2 mt-1 leading-relaxed">{msg.message}</p>
                </div>
                
                <div className="flex justify-between items-center border-t border-slate-800/60 pt-2.5 mt-2">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    msg.isReplied ? 'bg-slate-800 text-slate-400' : 'bg-indigo-500/10 text-indigo-400'
                  }`}>
                    {msg.isReplied ? 'Replied' : 'Pending Action'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
