import React, { useState } from 'react';
import { Navigate, Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { 
  LayoutDashboard, Code2, Award, Briefcase, FileText, 
  BookOpen, Inbox, Settings, LogOut, ArrowLeft, Menu, X, Shield 
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminLayout = () => {
  const { isAuthenticated, loading, logoutAdmin, adminUser } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Guard: if not authenticated, redirect to admin login
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Projects', path: '/admin/projects', icon: Code2 },
    { name: 'Manage Skills', path: '/admin/skills', icon: Code2 },
    { name: 'Manage Certificates', path: '/admin/certificates', icon: Award },
    { name: 'Manage Experiences', path: '/admin/experiences', icon: Briefcase },
    { name: 'Manage Achievements', path: '/admin/achievements', icon: TrophyIcon },
    { name: 'Manage Blogs', path: '/admin/blogs', icon: BookOpen },
    { name: 'Manage Resumes', path: '/admin/resumes', icon: FileText },
    { name: 'Inquiries Inbox', path: '/admin/messages', icon: Inbox },
    { name: 'System Settings', path: '/admin/settings', icon: Settings },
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      
      {/* Mobile Nav Header */}
      <div className="md:hidden flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-500" />
          <span className="font-extrabold tracking-tight text-sm text-indigo-400">Admin Console</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Sidebar */}
      <aside className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-slate-900 border-r border-slate-800/80 flex flex-col justify-between py-6 px-4 z-40 transition-transform duration-300 md:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div>
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5 px-3 mb-8">
            <Shield className="w-6 h-6 text-indigo-500" />
            <div>
              <span className="font-black text-sm block">Yashwani.dev</span>
              <span className="text-[10px] text-indigo-400 font-bold block uppercase tracking-wider">Control Panel</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/15'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Action Controls (Back to site & Logout) */}
        <div className="space-y-2 pt-6 border-t border-slate-800">
          {/* User Profile Info */}
          <div className="px-3 pb-4">
            <div className="text-[11px] font-bold text-slate-350">{adminUser?.username || 'Admin'}</div>
            <div className="text-[9px] text-slate-500 line-clamp-1 mt-0.5">{adminUser?.email}</div>
          </div>

          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Exit Dashboard
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all cursor-pointer text-left"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content drawer */}
      <div className="flex-grow p-6 md:p-10 max-h-screen overflow-y-auto w-full">
        {/* Render child pages */}
        <Outlet />
      </div>

    </div>
  );
};

// Fallback trophy icon
const TrophyIcon = ({ className }) => <Award className={className} />;

export default AdminLayout;
export { TrophyIcon };
