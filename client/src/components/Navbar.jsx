import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/residential', label: 'Residential' },
  { to: '/commercial', label: 'Commercial' },
  { to: '/landscaping', label: 'Landscaping' },
  { to: '/about', label: 'About' },
];

const linkClass = ({ isActive }) =>
  `font-label-md text-label-md transition-colors ${
    isActive ? 'text-primary border-b-2 border-brand-teal pb-1' : 'text-on-surface-variant hover:text-secondary'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-md border-b border-outline-variant/60">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-margin-mobile md:px-margin-desktop py-sm">
        <Link to="/" className="flex items-center" aria-label="Klean Compound home" onClick={() => setOpen(false)}>
          <img src="/brand/logo-horizontal.svg" alt="Klean Compound" className="h-9 md:h-10 w-auto" />
        </Link>

        <div className="hidden lg:flex items-center gap-lg">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-md">
          <Link
            to="/contact"
            className="hidden lg:inline-block whitespace-nowrap bg-primary text-on-primary px-md py-sm rounded-lg font-label-md hover:bg-primary-container transition-colors active:scale-95"
          >
            Get a Quote
          </Link>
          <button
            aria-label="Toggle menu"
            className="lg:hidden material-symbols-outlined p-sm rounded-lg hover:bg-surface-container-high/50"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'close' : 'menu'}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-margin-mobile py-md flex flex-col gap-md">
          {links.concat({ to: '/contact', label: 'Contact' }).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
