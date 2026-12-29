import React, { useEffect, useRef, useState } from 'react';
import './site-navigation.css';

const links = [['Work', '/#work-gate'], ['Services', '/services'], ['About', '/about'], ['Pricing', '/pricing'], ['Careers', '/careers']];

export default function SiteNavigation({ back = null }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const path = window.location.pathname;
  useEffect(() => {
    if (!open) return undefined;
    const close = event => {
      if (event.type === 'keydown' && event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      } else if (event.type === 'pointerdown' && !root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [open]);
  return <header className="studio-header" ref={root}>
    <a className="studio-logo" href="/#top" aria-label="Modern Day home"><img src="/brand/modern-day-marketing-agency-transparent.png" alt="Modern Day Marketing Agency" width="2600" height="830" /></a>
    {back || <a className="studio-about" href="/about" aria-current={path.startsWith('/about') ? 'page' : undefined}>About</a>}
    <button className="studio-menu" type="button" ref={toggle} aria-expanded={open} aria-controls="studio-navigation" onClick={() => setOpen(!open)}><span>{open ? 'Close' : 'Menu'}</span><i aria-hidden="true" /></button>
    <nav className={open ? 'studio-nav is-open' : 'studio-nav'} id="studio-navigation" aria-label="Main navigation">
      {links.map(([label, href]) => <a key={href} href={href} aria-current={href !== '/#work-gate' && (path === href || path.startsWith(`${href}/`)) ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="studio-contact" href="/contact" aria-current={path === '/contact' ? 'page' : undefined} onClick={() => setOpen(false)}>Let’s talk </a>
    </nav>
  </header>;
}
