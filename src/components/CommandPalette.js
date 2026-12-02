import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EMAIL, LINKS } from '../data';
import { useSite } from '../context';

const CommandPalette = () => {
  const navigate = useNavigate();
  const { paletteOpen, setPaletteOpen, toggleTheme, showToast } = useSite();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  const commands = useMemo(
    () => [
      { id: 'home', label: 'go to home', hint: '1', action: () => navigate('/') },
      { id: 'projects', label: 'go to projects', hint: '2', action: () => navigate('/projects') },
      { id: 'blog', label: 'go to blog', hint: '3', action: () => navigate('/blogs') },
      { id: 'theme', label: 'toggle light / dark theme', hint: 't', action: toggleTheme },
      {
        id: 'email',
        label: `copy email address (${EMAIL})`,
        hint: 'c',
        action: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
          } catch (_) {}
          showToast(`copied to clipboard · ${EMAIL}`);
        },
      },
      ...LINKS.filter((link) => !link.copy).map((link) => ({
        id: link.label,
        label: `open ${link.label}`,
        hint: link.label,
        action: () => window.open(link.href, '_blank', 'noopener,noreferrer'),
      })),
    ],
    [navigate, toggleTheme, showToast]
  );

  const filtered = commands.filter(
    (cmd) => cmd.label.toLowerCase().includes(query.trim().toLowerCase()) || cmd.hint.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    if (paletteOpen) {
      setQuery('');
      setSelected(0);
    }
  }, [paletteOpen]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  if (!paletteOpen) return null;

  const run = (cmd) => {
    setPaletteOpen(false);
    cmd.action();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/50 backdrop-blur-[3px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) setPaletteOpen(false);
      }}
    >
      <div
        className="w-full max-w-[480px] rounded-xl border shadow-2xl overflow-hidden"
        style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-strong)' }}
      >
        <div className="px-4 py-3 border-b flex items-center gap-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
          <span className="text-[13px]" style={{ color: 'var(--accent-kashmir)' }}>›</span>
          <input
            autoFocus
            type="text"
            placeholder="type a command or search..."
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setSelected((i) => (i + 1) % Math.max(1, filtered.length));
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setSelected((i) => (i - 1 + filtered.length) % Math.max(1, filtered.length));
              } else if (event.key === 'Enter' && filtered[selected]) {
                event.preventDefault();
                run(filtered[selected]);
              } else if (event.key === 'Escape') {
                setPaletteOpen(false);
              }
            }}
            className="w-full bg-transparent text-[13px] focus:outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <kbd className="text-[10px] px-1.5 py-0.5 rounded border shrink-0" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
            esc
          </kbd>
        </div>
        <div className="p-2 max-h-[300px] overflow-y-auto">
          {filtered.length === 0 && (
            <div className="py-6 text-center text-[12px]" style={{ color: 'var(--text-muted)' }}>
              no matching commands
            </div>
          )}
          {filtered.map((cmd, idx) => (
            <button
              key={cmd.id}
              type="button"
              onMouseEnter={() => setSelected(idx)}
              onClick={() => run(cmd)}
              className="w-full text-left px-3 py-2.5 rounded-md flex items-center justify-between text-[12.5px] transition-colors cursor-pointer"
              style={{
                backgroundColor: idx === selected ? 'var(--bg-hover)' : 'transparent',
                color: idx === selected ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              <span className="flex items-center gap-2">
                <span style={{ color: idx === selected ? 'var(--accent-kashmir)' : 'transparent' }}>·</span>
                <span>{cmd.label}</span>
              </span>
              <kbd className="text-[10px] px-1.5 py-0.5 rounded border" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                {cmd.hint}
              </kbd>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
