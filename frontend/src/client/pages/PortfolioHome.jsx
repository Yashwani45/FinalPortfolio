import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import Projects from '../sections/Projects';
import Certificates from '../sections/Certificates';
import Achievements from '../sections/Achievements';
import BlogSection from '../sections/BlogSection';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';
import CustomCursor from '../../components/CustomCursor';
import InteractiveBackground from '../../components/InteractiveBackground';
import CmdPalette from '../../components/CmdPalette';
import { useSettings } from '../../context/SettingsContext';

const PortfolioHome = () => {
  const location = useLocation();
  const { settings } = useSettings();

  // Scroll to section logic if routed back from a separate page with state
  useEffect(() => {
    if (location.state?.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      
      // Clear location state history to prevent re-triggering scroll on refreshes
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Set default page title from database SEO settings
  useEffect(() => {
    if (settings?.seo?.siteTitle) {
      document.title = settings.seo.siteTitle;
    }
    
    if (settings?.seo?.metaDescription) {
      const descTag = document.querySelector('meta[name="description"]');
      if (descTag) {
        descTag.setAttribute('content', settings.seo.metaDescription);
      }
    }
  }, [settings]);

  return (
    <>
      {/* Premium UX Utilities */}
      <CustomCursor />
      <InteractiveBackground />
      <CmdPalette />

      {/* Main Layout */}
      <Navbar />
      
      {/* Announcement banner if set by Admin */}
      {settings?.theme?.announcementText && (
        <div className="bg-indigo-600 text-white text-xs font-bold text-center py-2 px-4 fixed top-[68px] left-0 w-full z-30 tracking-wide select-none shadow-md">
          {settings.theme.announcementText}
        </div>
      )}

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Achievements />
        <BlogSection />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default PortfolioHome;
