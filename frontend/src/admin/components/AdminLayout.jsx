import React, { useState, useEffect, useRef } from 'react';
import { Navigate, Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  LayoutDashboard, Code2, Award, Briefcase, FileText, 
  BookOpen, Inbox, Settings, LogOut, ArrowLeft, Menu, X, Shield,
  Search, Bell, Sun, Moon, ChevronRight, User, ExternalLink,
  ChevronLeft, Sparkles, CheckCircle2, Circle, Trophy as TrophyIcon
} from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const AdminLayout = () => {
  const { isAuthenticated, loading, logoutAdmin, adminUser } = useAdminAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const [recentNotifications, setRecentNotifications] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchNotifications = async () => {
        try {
          const res = await axios.get('/api/contact/messages');
          if (res.data?.messages) {
            const unread = res.data.messages.filter(m => !m.isReplied);
            setUnreadCount(unread.length);
            setRecentNotifications(res.data.messages.slice(0, 5));
          }
        } catch (err) {}
      };
      fetchNotifications();
    }
  }, [isAuthenticated, location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafbff] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-500">Authenticating session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard, category: 'Overview' },
    { name: 'Manage Projects', path: '/admin/projects', icon: Code2, category: 'Content' },
    { name: 'Manage Skills', path: '/admin/skills', icon: Code2, category: 'Content' },
    { name: 'Certificates', path: '/admin/certificates', icon: Award, category: 'Content' },
    { name: 'Experience', path: '/admin/experiences', icon: Briefcase, category: 'Content' },
    { name: 'Achievements', path: '/admin/achievements', icon: TrophyIcon, category: 'Content' },
    { name: 'Blogs & Articles', path: '/admin/blogs', icon: BookOpen, category: 'Content' },
    { name: 'Manage Resumes', path: '/admin/resumes', icon: FileText, category: 'Content' },
    { name: 'Inquiries Inbox', path: '/admin/messages', icon: Inbox, badge: unreadCount > 0 ? unreadCount : null, category: 'Communication' },
    { name: 'System Settings', path: '/admin/settings', icon: Settings, category: 'System' },
  ];

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      toast.success('Logged out successfully.');
      navigate('/admin/login');
    } catch (err) {
      toast.error('Logout failed.');
    }
  };

  const getBreadcrumbs = () => {
    const current = menuItems.find(item => item.path === location.pathname);
    return current ? current.name : 'Dashboard';
  };

  const searchResults = menuItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fafbff] text-slate-900 flex flex-col md:flex-row font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between px-5 py-3.5 bg-white border-b border-slate-200 z-30 sticky top-0 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-orange-500 text-white shadow-md shadow-orange-500/20">
            <Shield className="w-4 h-4" />
          </div>
          <span className="font-black tracking-tight text-sm text-slate-900">Yashwani.dev</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar Backdrop Overlay (Mobile) */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Desktop / Mobile Collapsible Sidebar */}
      <aside 
        className={`fixed md:sticky top-0 left-0 h-screen bg-white border-r border-slate-200/80 flex flex-col justify-between py-5 z-40 transition-all duration-300 shadow-sm ${
          sidebarCollapsed ? 'w-20 px-3' : 'w-64 px-4'
        } ${
          sidebarOpen ? 'translate-x-0 w-64 px-4' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto no-scrollbar">
          {/* Sidebar Logo Header */}
          <div className="flex items-center justify-between px-2 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-orange-500 shadow-lg shadow-orange-500/20 flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              {(!sidebarCollapsed || sidebarOpen) && (
                <div className="overflow-hidden">
                  <span className="font-black text-sm block tracking-tight text-slate-900 leading-tight">
                    Yashwani.dev<span className="text-orange-500">.</span>
                  </span>
                  <span className="text-[10px] text-orange-600 font-bold block uppercase tracking-wider">
                    Product CMS Console
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden md:flex p-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
              title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Quick Command Search Bar inside Sidebar */}
          {(!sidebarCollapsed || sidebarOpen) && (
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 text-xs mb-6 transition-all group"
            >
              <div className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 group-hover:text-orange-500 transition-colors" />
                <span>Search features...</span>
              </div>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-white text-slate-500 rounded border border-slate-200 shadow-sm">
                Ctrl K
              </kbd>
            </button>
          )}

          {/* Navigation Items */}
          <nav className="space-y-1.5 flex-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  title={sidebarCollapsed ? item.name : undefined}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all group relative ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-white' : 'text-slate-500 group-hover:text-orange-500'
                    }`} />
                    {(!sidebarCollapsed || sidebarOpen) && (
                      <span className="truncate">{item.name}</span>
                    )}
                  </div>

                  {item.badge && (!sidebarCollapsed || sidebarOpen) && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-orange-600 text-white shadow-sm">
                      {item.badge}
                    </span>
                  )}
                  {item.badge && sidebarCollapsed && !sidebarOpen && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-orange-500" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Footer User & Actions */}
          <div className="pt-4 mt-4 border-t border-slate-200 space-y-1">
            <Link
              to="/"
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
              title={sidebarCollapsed ? "Exit to Public Site" : undefined}
            >
              <ExternalLink className="w-4 h-4 text-slate-500" />
              {(!sidebarCollapsed || sidebarOpen) && <span>Live Portfolio</span>}
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50 transition-all text-left"
              title={sidebarCollapsed ? "Sign Out" : undefined}
            >
              <LogOut className="w-4 h-4" />
              {(!sidebarCollapsed || sidebarOpen) && <span>Sign Out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="hidden md:flex items-center justify-between px-8 py-4 bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-30 shadow-sm">
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-slate-400">Admin</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-orange-600 font-bold">{getBreadcrumbs()}</span>
            </div>

            <span className="h-4 w-px bg-slate-200 mx-1" />

            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              CMS Operational
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 text-xs flex items-center gap-2"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search...</span>
              <kbd className="px-1 py-0.2 text-[9px] font-mono bg-white text-slate-500 rounded border border-slate-200 shadow-sm">Ctrl K</kbd>
            </button>

            {/* Notification Popover */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 relative"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-orange-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl p-4 z-50 space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <Inbox className="w-3.5 h-3.5 text-orange-500" /> Recent Inquiries
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">{unreadCount} unreplied</span>
                    </div>

                    <div className="space-y-2 max-h-60 overflow-y-auto no-scrollbar">
                      {recentNotifications.length === 0 ? (
                        <p className="text-xs text-slate-500 text-center py-4">No recent messages.</p>
                      ) : (
                        recentNotifications.map((m) => (
                          <Link
                            key={m._id}
                            to="/admin/messages"
                            onClick={() => setNotificationsOpen(false)}
                            className="block p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 hover:border-orange-500/40 transition-colors"
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-xs font-bold text-slate-900">{m.firstName} {m.lastName}</span>
                              <span className="text-[9px] text-slate-400">{new Date(m.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-[11px] text-slate-600 truncate mt-0.5">{m.subject}</p>
                          </Link>
                        ))
                      )}
                    </div>

                    <Link
                      to="/admin/messages"
                      onClick={() => setNotificationsOpen(false)}
                      className="block text-center text-xs font-bold text-orange-600 hover:underline pt-2 border-t border-slate-100"
                    >
                      View All Messages →
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pl-2 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 transition-colors"
              >
                <div className="w-6 h-6 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  {adminUser?.email?.[0]?.toUpperCase() || 'A'}
                </div>
                <span className="text-xs font-bold text-slate-800 max-w-[100px] truncate">
                  {adminUser?.email || 'Admin'}
                </span>
              </button>

              <AnimatePresence>
                {profileDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 space-y-1"
                  >
                    <div className="p-2.5 border-b border-slate-100">
                      <p className="text-xs font-bold text-slate-900">Yashwani Kushwaha</p>
                      <p className="text-[10px] text-slate-500 truncate">{adminUser?.email || 'admin@yashwani.dev'}</p>
                    </div>

                    <Link
                      to="/admin/settings"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    >
                      <Settings className="w-3.5 h-3.5 text-slate-500" />
                      Settings & Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-red-600 hover:bg-red-50 text-left font-semibold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* Global Quick Search Modal (Ctrl + K) */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden z-50 p-4"
            >
              <div className="flex items-center gap-3 px-3 pb-3 border-b border-slate-100">
                <Search className="w-4 h-4 text-orange-500" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search admin modules & features..."
                  className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                />
                <button onClick={() => setSearchOpen(false)} className="text-slate-400 hover:text-slate-600 text-xs">
                  Esc
                </button>
              </div>

              <div className="py-3 max-h-60 overflow-y-auto space-y-1">
                {searchResults.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">No matching navigation links found.</p>
                ) : (
                  searchResults.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-4 h-4 text-orange-500" />
                          <span>{item.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{item.category}</span>
                      </Link>
                    );
                  })
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AdminLayout;
