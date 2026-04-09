'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const CtaBand: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.querySelectorAll('.animate-on-scroll').forEach((child, i) => {
              setTimeout(() => child.classList.add('animate-up'), i * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="complaint" ref={sectionRef} className="cta-band py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-on-scroll flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cc-accent text-cc-accent text-2xs font-800 uppercase tracking-widest">
            <Icon name="ShieldCheckIcon" size={12} className="text-cc-accent" />
            Department of Municipal Services
          </span>
        </div>

        <h2 className="animate-on-scroll text-4xl sm:text-5xl font-800 text-white leading-tight tracking-tight mb-6">
            Your Partner in Building a Better Community
        </h2>

        <p className="animate-on-scroll text-lg text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
Every compliance case follows a clear path to resolution. Access your property information instantly — no account setup or personal data required.
        </p>

        <div className="animate-on-scroll flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="#search" className="btn-primary-cta">
            <Icon name="MagnifyingGlassIcon" size={16} className="text-cc-primary-dark" />
Search Property Records
          </a>
          <a href="#complaint" className="btn-secondary-cta">
            <Icon name="FlagIcon" size={16} className="text-white" />
File Compliance Report
          </a>
        </div>

        {/* Reassurance line */}
        <div className="animate-on-scroll mt-12 flex flex-wrap justify-center gap-8">
          {[
            { icon: 'LockClosedIcon', text: 'Instant access' },
            { icon: 'ClockIcon', text: 'Real-time updates' },
            { icon: 'DocumentTextIcon', text: 'Official municipal data' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-1.5 text-white/50 text-xs font-600">
              <Icon name={item.icon as any} size={13} className="text-white/40" />
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CtaBand;