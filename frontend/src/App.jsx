import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { SettingsProvider } from './context/SettingsContext';

// Public Pages
import PortfolioHome from './client/pages/PortfolioHome';
import BlogDetails from './client/pages/BlogDetails';
import NotFound from './client/pages/NotFound';

// Admin Pages
import AdminLogin from './admin/pages/AdminLogin';
import AdminLayout from './admin/components/AdminLayout';
import AdminDashboard from './admin/pages/AdminDashboard';
import ManageProjects from './admin/pages/ManageProjects';
import ManageSkills from './admin/pages/ManageSkills';
import ManageCertificates from './admin/pages/ManageCertificates';
import ManageExperiences from './admin/pages/ManageExperiences';
import ManageAchievements from './admin/pages/ManageAchievements';
import ManageBlogs from './admin/pages/ManageBlogs';
import ManageResumes from './admin/pages/ManageResumes';
import ManageMessages from './admin/pages/ManageMessages';
import ManageSettings from './admin/pages/ManageSettings';

function App() {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <AdminAuthProvider>
          <Router>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#1e293b',
                  color: '#f1f5f9',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: '600',
                },
                success: {
                  iconTheme: { primary: '#6366f1', secondary: '#f1f5f9' },
                },
                error: {
                  iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' },
                },
              }}
            />

            <Routes>
              {/* ====== Public Portfolio Routes ====== */}
              <Route path="/" element={<PortfolioHome />} />
              <Route path="/blog/:slugOrId" element={<BlogDetails />} />

              {/* ====== Admin Panel Routes ====== */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

              {/* Protected Admin Layout (guards auth inside AdminLayout) */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="projects" element={<ManageProjects />} />
                <Route path="skills" element={<ManageSkills />} />
                <Route path="certificates" element={<ManageCertificates />} />
                <Route path="experiences" element={<ManageExperiences />} />
                <Route path="achievements" element={<ManageAchievements />} />
                <Route path="blogs" element={<ManageBlogs />} />
                <Route path="resumes" element={<ManageResumes />} />
                <Route path="messages" element={<ManageMessages />} />
                <Route path="settings" element={<ManageSettings />} />
              </Route>

              {/* ====== 404 Catch-all ====== */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </AdminAuthProvider>
      </SettingsProvider>
    </ThemeProvider>
  );
}

export default App;
