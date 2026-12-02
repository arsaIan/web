import React, { useEffect } from 'react';
import { useSite } from '../context';

const Toast = () => {
  const { toast, setToast } = useSite();

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(id);
  }, [toast, setToast]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 pointer-events-none transition-all duration-300 ${
        toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <div
        className="px-3.5 py-2 rounded-lg border text-[12px] shadow-xl backdrop-blur-md flex items-center gap-2.5"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-kashmir)' }} />
        <span>{toast || 'copied'}</span>
      </div>
    </div>
  );
};

export default Toast;
