import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search, Ghost } from 'lucide-react';
import CustomCursor from '../../components/CustomCursor';
import InteractiveBackground from '../../components/InteractiveBackground';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <>
      <CustomCursor />
      <InteractiveBackground />

      <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-lg"
        >
          {/* Animated ghost icon */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 mb-8"
          >
            <Ghost className="w-12 h-12 text-indigo-500" />
          </motion.div>

          {/* Large 404 text */}
          <h1 className="text-8xl md:text-9xl font-black bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent select-none">
            404
          </h1>

          <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mt-4">
            Page Not Found
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 max-w-sm mx-auto leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm hover:opacity-90 shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <Home className="w-4 h-4" />
              Back to Portfolio
            </button>

            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>

          {/* Keyboard shortcut hint */}
          <div className="mt-12 text-xs text-slate-400">
            Tip: Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-[10px]">Ctrl + K</kbd> to search anywhere
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default NotFound;
