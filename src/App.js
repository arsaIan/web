import React, { useEffect } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { SiteProvider, useSite } from './context';
import Atmosphere from './components/Atmosphere';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Projects from './components/Projects';
import Blogs from './components/Blogs';
import BlogPost from './components/BlogPost';
import CommandPalette from './components/CommandPalette';
import Toast from './components/Toast';

const Shell = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { setPaletteOpen, toggleTheme } = useSite();

  useEffect(() => {
    const onMove = (event) => {
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (isCmdK) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;

      if (event.key === 'Escape') {
        setPaletteOpen(false);
      } else if (event.key === '/') {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (event.key === '1') {
        navigate('/');
      } else if (event.key === '2') {
        navigate('/projects');
      } else if (event.key === '3') {
        navigate('/blogs');
      } else if (event.key.toLowerCase() === 't') {
        toggleTheme();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, setPaletteOpen, toggleTheme]);

  return (
    <>
      <Atmosphere />
      <div
        className="relative z-10 w-full max-w-[820px] mx-auto px-6 sm:px-12 min-h-svh flex flex-col border-x selection:bg-red-500/20 selection:text-red-400"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <Navbar />
        <main className="flex-1 py-6 sm:py-16">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="/about" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <CommandPalette />
      <Toast />
    </>
  );
};

function App() {
  return (
    <SiteProvider>
      <Router>
        <Shell />
      </Router>
    </SiteProvider>
  );
}

export default App;
