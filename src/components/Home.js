import React, { useEffect, useRef, useState } from 'react';
import { useSite } from '../context';

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789/._-';

const Home = () => {
  const { showToast } = useSite();
  const [clock, setClock] = useState('--:--:-- ist');
  const [name, setName] = useState('arsalan');
  const [kashmirPinned, setKashmirPinned] = useState(false);
  const [kashmirOpen, setKashmirOpen] = useState(false);
  const scrambleRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setClock(`${formatted} ist`);
      } catch (_) {
        setClock('ist');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => {
      clearInterval(id);
      clearInterval(scrambleRef.current);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('kashmir-active', kashmirOpen);
    return () => document.body.classList.remove('kashmir-active');
  }, [kashmirOpen]);

  const scramble = () => {
    const target = 'arsalan';
    let iteration = 0;
    clearInterval(scrambleRef.current);
    scrambleRef.current = setInterval(() => {
      setName(
        target
          .split('')
          .map((char, idx) => (idx < iteration ? target[idx] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join('')
      );
      if (iteration >= target.length) {
        clearInterval(scrambleRef.current);
        setName(target);
      }
      iteration += 0.45;
    }, 28);
  };

  const showKashmir = () => setKashmirOpen(true);
  const hideKashmir = () => {
    if (!kashmirPinned) setKashmirOpen(false);
  };

  return (
    <section className="view-section">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5 text-[11.5px] tracking-tight" style={{ color: 'var(--text-muted)' }}>
          <span className="live-dot w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>blr · 12.97° n, 77.59° e</span>
          <span className="opacity-40">/</span>
          <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>{clock}</span>
        </div>

        <div className="inline-flex flex-col items-end">
          <h1
            data-value="arsalan"
            onMouseEnter={scramble}
            className="font-bold tracking-[-0.035em] leading-[1.1] select-none cursor-default"
            style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--text-primary)' }}
          >
            {name}
          </h1>
          <p className="mt-1.5 text-[11px] tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
            ar-sa-laan
          </p>
        </div>

        <div className="relative">
          <p className="text-[15px] sm:text-[16.5px] leading-[1.8] max-w-[540px] font-normal" style={{ color: 'var(--text-secondary)' }}>
            vibecoder from{' '}
            <button
              type="button"
              className="kashmir-word font-medium cursor-pointer focus:outline-none"
              onMouseEnter={showKashmir}
              onMouseLeave={hideKashmir}
              onClick={() => {
                const next = !kashmirPinned;
                setKashmirPinned(next);
                setKashmirOpen(next);
                if (next) showToast('pinned coordinates · 34.0837° N, 74.7973° E');
              }}
            >
              kashmir
            </button>
            , currently in bangalore
          </p>

          <div
            className={`mt-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-md border text-[11px] transition-all duration-300 ${
              kashmirOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none'
            }`}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-kashmir)' }} />
            <span className="tabular-nums">34.0837° N, 74.7973° E · 1,585m</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
