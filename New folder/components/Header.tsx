'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '@/data/site';

const links = [['About', '#about'], ['Services', '#services'], ['Work', '#work'], ['Company', '#company'], ['Contact', '#contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className="header">
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>{site.shortName}</a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="menu" className={open ? 'menu open' : 'menu'}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}
