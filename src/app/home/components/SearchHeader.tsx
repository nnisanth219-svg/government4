'use client';
import React, { useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

const SearchHeader: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const children = el.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    children.forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="search"
      ref={sectionRef}
      className="pt-28 pb-16 px-4 sm:px-6 bg-cc-bg"
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Office label */}
        <div className="animate-on-scroll stagger-1 flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cc-primary-light border border-cc-divider text-cc-primary-dark text-2xs font-700 uppercase tracking-wider">
            <Icon name="BuildingOffice2Icon" size={13} className="text-cc-primary" />
            Department of Municipal Services
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-on-scroll stagger-2 text-4xl sm:text-5xl md:text-6xl font-900 text-cc-slate leading-tight tracking-tight mb-4 font-playfair">
          Verify Property Compliance
        </h1>
        <p className="animate-on-scroll stagger-3 text-lg sm:text-xl text-cc-slate-light font-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Search any address or reference number to access inspection records, compliance requirements, and action deadlines for your property.
        </p>

        {/* Search bar */}
        <div className="animate-on-scroll stagger-4 search-bar-container flex items-center gap-4 px-5 py-4 mb-6">
          <Icon name="MagnifyingGlassIcon" size={20} className="text-cc-slate-muted flex-shrink-0" />
          <input
            type="text"
            className="search-input flex-1"
            placeholder="Search address or case ID..."
            aria-label="Property address or case identifier"
          />
          <button className="btn-lookup" aria-label="Search property">
            Search
          </button>
        </div>

        {/* Category chips */}
        <div className="animate-on-scroll stagger-5 flex flex-wrap justify-center gap-3">
          <a href="#violations" className="category-chip">
            <Icon name="ExclamationTriangleIcon" size={13} className="text-cc-warning" />
            Inspection Types
          </a>
          <a href="#complaint" className="category-chip chip-red">
            <Icon name="FlagIcon" size={13} className="text-cc-danger" />
            Submit Report
          </a>
          <a href="#pay" className="category-chip">
            <Icon name="CreditCardIcon" size={13} className="text-cc-primary" />
            Make Payment
          </a>
        </div>

        {/* CTA link */}
        <div className="animate-on-scroll stagger-5 mt-8">
          <a
            href="#search"
            className="inline-flex items-center gap-2 text-cc-primary-dark font-600 text-sm hover:text-cc-primary transition-all"
          >
            Start Property Verification
            <Icon name="ArrowRightIcon" size={14} className="text-cc-primary" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SearchHeader;