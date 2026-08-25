import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { Lock, Mail, AlertTriangle, ShieldCheck, Sparkles, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from "framer-motion";

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const { loginAdmin, isAuthenticated, loading } = useAdminAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg('');
      const res = await loginAdmin(email, password);
      if (res.success) {
        toast.success('Access Granted. Welcome to Dashboard.');
        navigate('/admin/dashboard');
      } else {
        setErrorMsg(res.message);
        toast.error(res.message);
      }
    } catch (err) {
      setErrorMsg('An unexpected network error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafbff] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbff] text-slate-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* Perspective Orange Grid Lines Background */}
      <div className="absolute inset-0 opacity-15 pointer-events-none flex items-center justify-center">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(249, 115, 22, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(249, 115, 22, 0.2) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Radial Orange Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-orange-500/10 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white border-2 border-dashed border-orange-500/40 p-8 rounded-3xl shadow-2xl relative z-10"
      >
        {/* Corner Markers */}
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-orange-500 rounded-sm" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-orange-500 rounded-sm" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-orange-500 rounded-sm" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-orange-500 rounded-sm" />

        {/* Header Icon */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mb-3 shadow-md">
            <KeyRound className="w-6 h-6 text-orange-500" />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900">
            Admin Console<span className="text-orange-500">.</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">Authenticate to manage portfolio CMS records</p>
        </div>

        {/* Error notification block */}
        {errorMsg && (
          <div className="mb-6 flex items-center gap-2 p-3.5 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-semibold">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yashwanikushwaha1@gmail.com"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 text-xs font-medium focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-orange-500 text-xs font-medium focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/25 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-white" />
            {submitting ? 'Authenticating...' : 'Sign In to Admin Dashboard'}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-slate-100 pt-4">
          <p className="text-[11px] text-slate-400 font-medium">
            Authorized Personnel Access Only • Yashwani Kushwaha CMS
          </p>
        </div>

      </motion.div>
    </div>
  );
};

export default AdminLogin;
