import React, { useEffect, useRef, useState } from 'react';
import { BackToTop } from './back-to-top.jsx';
import './styles.css';

export const journeyPath = '/about.html';

function Header({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const home = page === 'home' ? '' : '/';
  const links = [
    { label: 'Projects', href: home + '#projects' },
    { label: 'Skills', href: home + '#skills' },
    { label: 'Profiles', href: home + '#profiles' },
    { label: 'About my journey', href: journeyPath, page: 'journey' },
    { label: 'Blog', href: '/blog.html', page: 'blog' },
  ];

  function closeWithEscape(event) {
    if (event.key !== 'Escape' || !menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  return (
    <header className="site-header" onKeyDown={closeWithEscape}>
      <div className="wrap header-inner">
        <a className="brand" href={home || '#top'} onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">p.</span>
          <span>Pranay</span>
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span className="menu-icon" aria-hidden="true" />
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="site-navigation" className={menuOpen ? 'is-open' : undefined} aria-label="Main navigation">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              aria-current={page === link.page ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const [copyFeedback, setCopyFeedback] = useState('');

  useEffect(() => {
    if (!copyFeedback) return;
    const timeout = window.setTimeout(() => setCopyFeedback(''), copyFeedback === 'copied' ? 2200 : 4800);
    return () => window.clearTimeout(timeout);
  }, [copyFeedback]);

  async function copySiteLink() {
    try {
      await navigator.clipboard.writeText(new URL('/', window.location.href).href);
      setCopyFeedback('copied');
    } catch {
      setCopyFeedback('failed');
    }
  }

  const copyFailed = copyFeedback === 'failed';
  const copyMessage = copyFailed ? 'Couldn’t copy it. You can copy the address from your browser.' :
    copyFeedback === 'copied' ? 'Link copied.' : '';

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span className="footer-name">Pranay</span>
        <div className="footer-actions">
          <button className="footer-control" type="button" onClick={copySiteLink} aria-label="Copy site link">
            {copyFeedback === 'copied' ? 'Copied' : 'Copy link'}
          </button>
          <a className="footer-control" href="#top">Back to top</a>
          <span className={copyFailed ? 'copy-help' : 'visually-hidden'} role="status">{copyMessage}</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children, page = 'home' }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" tabIndex={-1} />
      <Header page={page} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}
