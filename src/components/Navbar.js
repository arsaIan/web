import React, { useLayoutEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV } from '../data';
import { useSite } from '../context';

const Navbar = () => {
  const { isDark, toggleTheme } = useSite();
  const location = useLocation();
  const navRef = useRef(null);
  const [indicator, setIndicator] = useState({ width: 0, x: 0 });

  useLayoutEffect(() => {
    const update = () => {
      const nav = navRef.current;
      if (!nav) return;
      const active = nav.querySelector('.nav-item.active');
      if (!active) return;
      setIndicator({ width: active.offsetWidth, x: active.offsetLeft });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [location.pathname]);

  return (
    <header className="pt-5 sm:pt-12 pb-4 sm:pb-6 flex items-center justify-between text-[13px]">
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={toggleTheme}
        className="group inline-flex items-center gap-2 py-1 px-2 -ml-2 rounded-md hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
        style={{ color: 'var(--text-secondary)' }}
      >
        <span className="w-1.5 h-1.5 rounded-full transition-colors" style={{ backgroundColor: 'var(--text-muted)' }} />
        <span className="group-hover:text-[var(--text-primary)] transition-colors">
          {isDark ? 'light' : 'dark'}
        </span>
      </button>

      <nav ref={navRef} aria-label="Main Navigation" className="relative flex items-center gap-6 sm:gap-8">
        {NAV.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `nav-item py-1 cursor-pointer text-[13px] ${isActive ? 'active' : ''}`}
          >
            {item.name}
          </NavLink>
        ))}
        <span
          id="nav-indicator"
          style={{ width: `${indicator.width}px`, transform: `translateX(${indicator.x}px)` }}
        />
      </nav>
    </header>
  );
};

export default Navbar;
