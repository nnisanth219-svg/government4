import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-cc-divider bg-cc-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + links */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <AppLogo
              size={24}
              text="BELIEVE"
              iconName="ShieldCheckIcon"
              className="text-cc-primary"
            />
            <nav className="flex items-center gap-5">
              <a href="#violations" className="footer-link">Inspections</a>
              <a href="#process" className="footer-link">Guidelines</a>
              <a href="#complaint" className="footer-link">Report Issue</a>
              <a href="#search" className="footer-link">Property Search</a>
            </nav>
          </div>

          {/* Copyright + legal */}
          <div className="flex items-center gap-4">
            <span className="text-xs text-cc-slate-muted">
              © {currentYear} Municipal Services Portal
            </span>
            <span className="text-cc-divider">·</span>
            <a href="#" className="footer-link text-xs">Privacy</a>
            <span className="text-cc-divider">·</span>
            <a href="#" className="footer-link text-xs">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;