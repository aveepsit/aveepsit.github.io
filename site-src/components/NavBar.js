import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { contact } from '@/data/resume';

const links = [['/', 'Home'], ['/about/', 'About'], ['/projects/', 'Projects']];

export default function NavBar() {
  const { asPath } = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [asPath]);
  const here = (href) => (href === '/' ? asPath === '/' : asPath.startsWith(href));
  return (
    <header className="nav">
      <button type="button" className="menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        <span className="sr">Menu</span>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><g stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? (<><line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" /></>) : (<><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></>)}</g></svg>
      </button>
      <nav id="site-menu" className={open ? 'links open' : 'links'} aria-label="Main">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className={here(href) ? 'active' : undefined} aria-current={here(href) ? 'page' : undefined}>{label}</Link>
        ))}
        <span className="mobile-only"><a href={contact.github} target="_blank" rel="noopener">GitHub</a><a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a></span>
      </nav>
      <Link href="/" className="logo" aria-label="Aveepsit Chowdhury, home">AC</Link>
      <div className="social">
        <a href={contact.github} target="_blank" rel="noopener">GitHub</a>
        <a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a>
        <ThemeToggle />
      </div>
    </header>
  );
}
