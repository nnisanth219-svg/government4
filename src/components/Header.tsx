'use client';
import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`nav-bar fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <AppLogo
            size={28}
            text="BELIEVE"
            iconName="ShieldCheckIcon"
            className="text-cc-primary"
          />
          <div className="hidden sm:block h-4 w-px bg-cc-divider" />
          <span className="hidden sm:block text-2xs font-600 tracking-wide uppercase text-cc-slate-muted">
            Municipal Compliance Portal
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#violations"
            className="text-xs font-600 uppercase tracking-wider text-cc-slate-light hover:text-cc-slate transition-colors"
          >
            Inspections
          </a>
          <a
            href="#process"
            className="text-xs font-600 uppercase tracking-wider text-cc-slate-light hover:text-cc-slate transition-colors"
          >
            Guidelines
          </a>
          <a
            href="#complaint"
            className="text-xs font-600 uppercase tracking-wider text-cc-slate-light hover:text-cc-slate transition-colors"
          >
            Report Issue
          </a>
        </nav>

        {/* CTA */}
        <a
          href="#search"
          className="btn-lookup text-xs py-2 px-4"
          style={{ fontSize: '0.75rem', padding: '0.5rem 1.1rem' }}
        >
          Search Now
        </a>
      </div>
    </header>
  );
};

export default Header;