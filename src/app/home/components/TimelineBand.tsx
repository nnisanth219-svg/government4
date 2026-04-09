'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Stat {
  value: string;
  label: string;
  sublabel: string;
  fillWidth: string;
  icon: string;
}

const stats: Stat[] = [
  {
    value: '12',
    label: 'Average Resolution Time',
    sublabel: 'Standard maintenance notices',
    fillWidth: '24%',
    icon: 'ClockIcon',
  },
  {
    value: '35',
    label: 'Average Resolution Time',
    sublabel: 'Permit & building compliance',
    fillWidth: '58%',
    icon: 'DocumentCheckIcon',
  },
  {
    value: '94%',
    label: 'Successfully Resolved',
    sublabel: 'Through voluntary compliance',
    fillWidth: '94%',
    icon: 'CheckBadgeIcon',
  },
  {
    value: '2,156',
    label: 'Cases Processed',
    sublabel: 'Annual completion rate',
    fillWidth: '82%',
    icon: 'ArchiveBoxCheckIcon',
  },
];

const TimelineBand: React.FC = () => {
  const bandRef = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            setAnimated(true);
            // Animate children
            el.querySelectorAll('.animate-on-scroll').forEach((child, i) => {
              setTimeout(() => {
                child.classList.add('animate-up');
              }, i * 80);
            });
            // Animate progress bars
            el.querySelectorAll('.timeline-progress-fill').forEach((bar) => {
              setTimeout(() => {
                (bar as HTMLElement).classList.add('animate');
              }, 400);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <section id="process" ref={bandRef} className="timeline-band py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 text-white/60 text-2xs font-800 uppercase tracking-widest mb-4">
            <Icon name="ChartBarIcon" size={12} className="text-cc-primary" />
Municipal Compliance Metrics — 2024
          </span>
          <h2 className="text-2xl sm:text-3xl font-800 text-white leading-tight tracking-tight">
Efficient Processing. Measurable Results.
          </h2>
          <p className="text-sm text-white/50 mt-2 max-w-lg mx-auto">
All compliance cases follow structured resolution paths. Our metrics demonstrate consistent processing times and high success rates.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, i) => (
            <div
              key={stat.label + i}
              className="animate-on-scroll timeline-stat"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="flex justify-center mb-2">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Icon name={stat.icon as any} size={16} className="text-cc-primary" />
                </div>
              </div>
              <div className="timeline-stat-number">{stat.value}</div>
              <div className="timeline-stat-label">{stat.label}</div>
              <p className="text-2xs text-white/35 mt-1 leading-snug">{stat.sublabel}</p>
              <div className="timeline-progress-track mt-3">
                <div
                  className="timeline-progress-fill"
                  style={{ '--fill-width': stat.fillWidth } as React.CSSProperties}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Timeline visual */}
        <div className="animate-on-scroll border border-white/10 rounded-2xl p-6 bg-white/5 backdrop-blur-sm">
          <p className="text-2xs font-800 uppercase tracking-widest text-white/40 mb-5 text-center">
Standard Resolution Process — Maintenance Notice
          </p>
          <div className="flex items-center gap-0 relative">
            {[
              { label: 'Notice Delivered', day: 'Day 1', color: '#7C3AED' },
              { label: 'Compliance Period', day: 'Days 2–12', color: '#7C3AED' },
              { label: 'Follow-Up Review', day: 'Day 13', color: '#10B981' },
              { label: 'Resolution Complete', day: 'Day 14', color: '#10B981' },
            ].map((node, i, arr) => (
              <React.Fragment key={node.label}>
                <div className="flex flex-col items-center flex-shrink-0" style={{ minWidth: 0 }}>
                  <div
                    className="w-3 h-3 rounded-full border-2 border-white/20 mb-2 flex-shrink-0"
                    style={{ background: node.color, boxShadow: `0 0 8px ${node.color}60` }}
                  />
                  <p className="text-2xs font-700 text-white/70 text-center leading-tight" style={{ maxWidth: '72px' }}>
                    {node.label}
                  </p>
                  <p className="text-2xs text-white/35 mt-0.5 text-center">{node.day}</p>
                </div>
                {i < arr.length - 1 && (
                  <div className="flex-1 h-px bg-white/15 mx-2 mt-[-14px]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineBand;