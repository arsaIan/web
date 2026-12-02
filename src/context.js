import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const SiteContext = createContext(null);

export const useSite = () => useContext(SiteContext);

export const SiteProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme') || localStorage.getItem('arsln-theme');
    if (saved === 'light') return false;
    return saved !== 'light';
  });
  const [toast, setToast] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  const value = useMemo(
    () => ({
      isDark,
      toggleTheme,
      toast,
      showToast,
      setToast,
      paletteOpen,
      setPaletteOpen,
    }),
    [isDark, toggleTheme, toast, showToast, paletteOpen]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
};
