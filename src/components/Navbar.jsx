import React from 'react';

const links = [
  { label: 'About me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Selected work', href: '#projects' },
];

export default function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <header className="navbar" id="top">
      <a className="brand" href="#top" aria-label="Asra home">ASRA<span>.</span></a>
      <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '✕' : '☰'}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Start a conversation <span>↗</span></a>
    </header>
  );
}
