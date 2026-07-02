import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true);
  const [primaryColor, setPrimaryColor] = useState('#6366f1'); // default Indigo
  const [accentColor, setAccentColor] = useState('#ec4899'); // default Pink
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    // Fetch active settings from server on boot
    const fetchThemeSettings = async () => {
      try {
        const res = await axios.get('/api/settings');
        if (res.data?.settings) {
          const { theme } = res.data.settings;
          if (theme) {
            setPrimaryColor(theme.primaryColor || '#6366f1');
            setAccentColor(theme.accentColor || '#ec4899');
            setAnnouncement(theme.announcementText || '');
            
            // Set dark/light based on db defaults or localStorage
            const localTheme = localStorage.getItem('theme');
            if (localTheme) {
              setDarkMode(localTheme === 'dark');
            } else {
              setDarkMode(theme.darkModeByDefault ?? true);
            }
          }
        }
      } catch (err) {
        console.error('Failed to load theme settings from server:', err);
        // Fallback to local storage or defaults
        const localTheme = localStorage.getItem('theme');
        if (localTheme) {
          setDarkMode(localTheme === 'dark');
        }
      }
    };

    fetchThemeSettings();
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <ThemeContext.Provider value={{
      darkMode,
      toggleDarkMode,
      primaryColor,
      setPrimaryColor,
      accentColor,
      setAccentColor,
      announcement,
      setAnnouncement
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
