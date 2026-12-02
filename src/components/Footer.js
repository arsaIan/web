import React from 'react';
import { EMAIL, LINKS } from '../data';
import { useSite } from '../context';

const Footer = () => {
  const { showToast } = useSite();

  const onLinkClick = async (event, link) => {
    if (!link.copy) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch (_) {
      const el = document.createElement('textarea');
      el.value = EMAIL;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    showToast(`copied to clipboard · ${EMAIL}`);
  };

  return (
    <footer
      className="mt-auto pt-5 pb-6 sm:pt-6 sm:pb-11 border-t text-[12.5px]"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.copy ? undefined : '_blank'}
            rel={link.copy ? undefined : 'noopener noreferrer'}
            onClick={(event) => onLinkClick(event, link)}
            className="footer-item inline-flex items-center gap-1 cursor-pointer"
          >
            <span className="footer-idx text-[10px]">{link.id}</span>
            <span>{link.label}</span>
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
