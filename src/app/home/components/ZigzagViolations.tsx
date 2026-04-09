'use client';
import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ChecklistStep {
  number: string;
  title: string;
  description: string;
  badge?: string;
  badgeType?: 'primary' | 'accent' | 'danger' | 'success';
  stepType: 'primary' | 'accent' | 'danger' | 'resolved';
}

interface ViolationBlock {
  id: string;
  flip: boolean;
  severityLabel: string;
  severityType: 'low' | 'medium' | 'high';
  accentType: 'primary' | 'accent' | 'danger';
  iconType: 'landscape' | 'vehicle' | 'building' | 'document';
  category: string;
  title: string;
  description: string;
  examples: string[];
  steps: ChecklistStep[];
  alertNote?: string;
}

const violations: ViolationBlock[] = [
  {
    id: 'minor',
    flip: false,
    severityLabel: 'Standard Notice',
    severityType: 'low',
    accentType: 'primary',
    iconType: 'landscape',
    category: 'Landscape Maintenance Issues',
    title: 'Excessive Growth & Storage Violations',
    description:
      'Properties with vegetation over 12 inches height, accumulated materials, or stored items visible from public areas. These notices typically resolve within two weeks through voluntary compliance.',
    examples: ['Vegetation above 12"', 'Outdoor debris accumulation', 'Improper item storage', 'Vehicle parking on non-surfaces'],
    steps: [
      {
        number: '01',
        title: 'Notice Issued',
        description: 'A written notice is posted at the property and mailed to the owner of record.',
        badge: 'Day 1',
        badgeType: 'primary',
        stepType: 'primary',
      },
      {
        number: '02',
        title: 'Correction Window Opens',
        description: 'Owner has 14 days to mow, remove debris, or relocate vehicles to a legal surface.',
        badge: '14-Day Cure Period',
        badgeType: 'primary',
        stepType: 'primary',
      },
      {
        number: '03',
        title: 'Re-Inspection Scheduled',
        description: 'Inspector returns on Day 15. If corrected, case is closed with no fine.',
        badge: 'Day 15',
        badgeType: 'primary',
        stepType: 'primary',
      },
      {
        number: '04',
        title: 'Resolved — Case Closed',
        description: 'Confirmation letter mailed. No further action required. No fine assessed.',
        badge: 'Resolved ✓',
        badgeType: 'success',
        stepType: 'resolved',
      },
    ],
  },
  {
    id: 'moderate',
    flip: true,
    severityLabel: 'Permit Required',
    severityType: 'medium',
    accentType: 'accent',
    iconType: 'document',
    category: 'Construction & Installation Requirements',
    title: 'Structural Modifications & Display Installations',
    description:
      'Building modifications, perimeter installations, or commercial displays implemented without proper authorization or compliance with municipal zoning regulations and setback requirements.',
    examples: ['Exceeding height restrictions', 'Unauthorized construction', 'Non-compliant signage', 'Property line violations'],
    steps: [
      {
        number: '01',
        title: 'Stop-Work Order or Notice',
        description: 'If work is ongoing, a stop-work order is posted immediately. Otherwise, a standard notice is issued.',
        badge: 'Day 1',
        badgeType: 'accent',
        stepType: 'accent',
      },
      {
        number: '02',
        title: 'Documentation Required',
        description: 'Owner must submit permit application, site plan, or variance request within 21 days.',
        badge: '21-Day Window',
        badgeType: 'accent',
        stepType: 'accent',
      },
      {
        number: '03',
        title: 'Permit Review',
        description: 'County reviews application. Average review time: 7–10 business days for standard residential additions.',
        badge: '7–10 Day Review',
        badgeType: 'primary',
        stepType: 'primary',
      },
      {
        number: '04',
        title: 'Inspection & Sign-Off',
        description: 'Inspector verifies compliance with approved plans. Final approval issued if all conditions met.',
        badge: 'Day 30–45',
        badgeType: 'accent',
        stepType: 'accent',
      },
      {
        number: '05',
        title: 'Resolved — Permit Issued',
        description: 'Case closed. Permit certificate issued and recorded with property records.',
        badge: 'Resolved ✓',
        badgeType: 'success',
        stepType: 'resolved',
      },
    ],
    alertNote: 'Non-compliant installations may incur daily penalties of $200–$750 if not addressed within the specified correction period.',
  },
  {
    id: 'serious',
    flip: false,
    severityLabel: 'Critical Hazard',
    severityType: 'high',
    accentType: 'danger',
    iconType: 'building',
    category: 'Dangerous Conditions & Safety Risks',
    title: 'Compromised Buildings & Immediate Threats',
    description:
      'Buildings exhibiting significant structural deterioration, unsecured access points, or conditions posing immediate risk to public safety. These cases receive priority response and expedited handling.',
    examples: ['Roof system failure', 'Unsecured building access', 'Occupied condemned structures', 'Untreated fire damage'],
    steps: [
      {
        number: '01',
        title: 'Emergency Inspection',
        description: 'Inspector dispatched within 24 hours of complaint or observation. Conditions documented with photographs.',
        badge: 'Within 24 hrs',
        badgeType: 'danger',
        stepType: 'danger',
      },
      {
        number: '02',
        title: 'Immediate Abatement Order',
        description: 'Owner ordered to secure, stabilize, or demolish the hazardous condition. 72-hour compliance window for immediate dangers.',
        badge: '72-Hour Order',
        badgeType: 'danger',
        stepType: 'danger',
      },
      {
        number: '03',
        title: 'County Abatement (if non-compliant)',
        description: 'If owner does not act, the county contracts emergency repairs or demolition. All costs are liened against the property.',
        badge: 'Cost Lien Applied',
        badgeType: 'danger',
        stepType: 'danger',
      },
      {
        number: '04',
        title: 'Hearing Scheduled',
        description: 'Owner may contest at a Code Enforcement Board hearing within 30 days. Evidence and appeals accepted.',
        badge: '30-Day Hearing',
        badgeType: 'accent',
        stepType: 'accent',
      },
      {
        number: '05',
        title: 'Resolved — Hazard Abated',
        description: 'Final inspection confirms safe conditions. Lien released upon payment of abatement costs.',
        badge: 'Resolved ✓',
        badgeType: 'success',
        stepType: 'resolved',
      },
    ],
    alertNote: 'Non-compliance with emergency orders may result in legal action and potential criminal charges through the Municipal Court.',
  },
];

/* ── SVG line icons ── */
const ViolationIcon: React.FC<{ type: string; accentType: 'primary' | 'accent' | 'danger' }> = ({ type, accentType }) => {
  const colorMap = { primary: '#7C3AED', accent: '#10B981', danger: '#DC2626' };
  const c = colorMap[accentType];
  const strokeProps = { stroke: c, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };

  if (type === 'landscape') {
    return (
      <svg viewBox="0 0 80 80" className="violation-svg-icon" aria-hidden="true">
        <rect x="8" y="58" width="64" height="6" rx="3" fill={`${c}20`} stroke={c} strokeWidth="1.5" />
        <path d="M20 58 C20 58 18 45 24 38 C24 38 26 50 28 58" {...strokeProps} />
        <path d="M32 58 C32 58 28 40 36 30 C36 30 40 45 40 58" {...strokeProps} />
        <path d="M44 58 C44 58 42 42 50 35 C50 35 52 48 52 58" {...strokeProps} />
        <path d="M56 58 C56 58 54 46 60 40 C60 40 62 52 62 58" {...strokeProps} />
        <circle cx="24" cy="36" r="2" fill={c} opacity="0.5" />
        <circle cx="36" cy="28" r="2.5" fill={c} opacity="0.5" />
        <circle cx="50" cy="33" r="2" fill={c} opacity="0.5" />
        <circle cx="60" cy="38" r="2" fill={c} opacity="0.5" />
      </svg>
    );
  }

  if (type === 'vehicle') {
    return (
      <svg viewBox="0 0 80 80" className="violation-svg-icon" aria-hidden="true">
        <rect x="10" y="38" width="60" height="22" rx="4" fill={`${c}15`} {...strokeProps} />
        <path d="M18 38 L24 26 H56 L62 38" {...strokeProps} />
        <circle cx="24" cy="62" r="6" fill={`${c}20`} {...strokeProps} />
        <circle cx="56" cy="62" r="6" fill={`${c}20`} {...strokeProps} />
        <rect x="28" y="30" width="12" height="8" rx="2" fill={`${c}20`} {...strokeProps} />
        <rect x="44" y="30" width="12" height="8" rx="2" fill={`${c}20`} {...strokeProps} />
        <path d="M8 46 H10" {...strokeProps} strokeWidth="2.5" />
        <path d="M70 46 H72" {...strokeProps} strokeWidth="2.5" />
        {/* X mark over vehicle to indicate violation */}
        <path d="M34 14 L42 22 M42 14 L34 22" stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }

  if (type === 'building') {
    return (
      <svg viewBox="0 0 80 80" className="violation-svg-icon" aria-hidden="true">
        <path d="M10 68 H70" {...strokeProps} strokeWidth="2" />
        <path d="M14 68 V38 L40 18 L66 38 V68" {...strokeProps} />
        {/* Cracked/damaged roof */}
        <path d="M40 18 L66 38" {...strokeProps} />
        <path d="M40 18 L14 38" {...strokeProps} />
        <path d="M52 28 L56 32 L50 36" stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        {/* Warning marks */}
        <path d="M28 50 V60" {...strokeProps} strokeWidth="2.5" />
        <path d="M52 50 V60" {...strokeProps} strokeWidth="2.5" />
        <rect x="28" y="50" width="24" height="10" rx="1" fill={`${c}15`} stroke="none" />
        {/* Crack in wall */}
        <path d="M38 40 L41 46 L38 52" stroke={c} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        {/* Alert triangle */}
        <path d="M36 22 L40 16 L44 22 H36Z" fill={c} opacity="0.3" />
        <text x="40" y="22" textAnchor="middle" fontSize="5" fill={c} fontWeight="bold">!</text>
      </svg>
    );
  }

  // document / permit
  return (
    <svg viewBox="0 0 80 80" className="violation-svg-icon" aria-hidden="true">
      <rect x="16" y="22" width="48" height="36" rx="4" fill={`${c}15`} {...strokeProps} />
      <path d="M28 34 H52" {...strokeProps} strokeWidth="2" />
      <path d="M28 40 H44" {...strokeProps} strokeWidth="2" />
      <path d="M28 46 H48" {...strokeProps} strokeWidth="2" />
      {/* Stamp / X */}
      <circle cx="56" cy="52" r="10" fill={`${c}20`} stroke={c} strokeWidth="1.5" />
      <path d="M51 47 L61 57 M61 47 L51 57" stroke={c} strokeWidth="2" strokeLinecap="round" />
      {/* Post */}
      <path d="M40 58 V70" {...strokeProps} strokeWidth="2.5" />
    </svg>
  );
};

const ZigzagViolations: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const dir = entry.target.getAttribute('data-anim');
            if (dir === 'left') entry.target.classList.add('animate-left');
            else if (dir === 'right') entry.target.classList.add('animate-right');
            else entry.target.classList.add('animate-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    el.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="violations" ref={sectionRef} className="py-8">
      {violations.map((v, idx) => (
        <div key={v.id} id={v.id} className="zigzag-section py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start ${v.flip ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}`}
            >
              {/* Icon Panel */}
              <div
                className="animate-on-scroll"
                data-anim={v.flip ? 'right' : 'left'}
                style={{ animationDelay: '0.05s' }}
              >
                <div className="violation-icon-panel">
                  <div className={`panel-accent panel-accent-${v.accentType}`} />

                  <div className="flex items-start justify-between mb-6 mt-2">
                    <span className={`severity-badge severity-${v.severityType}`}>
                      {v.severityType === 'high' && (
                        <Icon name="ExclamationCircleIcon" size={12} className="text-cc-danger" />
                      )}
                      {v.severityLabel}
                    </span>
                    <span className="text-2xs font-700 text-cc-slate-muted uppercase tracking-widest">
                      {String(idx + 1).padStart(2, '0')} / 03
                    </span>
                  </div>

                  <ViolationIcon type={v.iconType} accentType={v.accentType} />

                  <div className="text-center mb-6">
                    <p className="section-label justify-center mb-2">{v.category}</p>
                    <h3 className="text-xl sm:text-2xl font-800 text-cc-slate leading-tight mb-3">
                      {v.title}
                    </h3>
                    <p className="text-sm text-cc-slate-light leading-relaxed">
                      {v.description}
                    </p>
                  </div>

                  {/* Examples list */}
                  <div className="bg-cc-bg rounded-xl p-4 border border-cc-divider">
                    <p className="text-2xs font-800 uppercase tracking-widest text-cc-slate-muted mb-3">
                      Common Examples
                    </p>
                    <ul className="space-y-1.5">
                      {v.examples.map((ex) => (
                        <li key={ex} className="flex items-center gap-2 text-sm text-cc-slate">
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{
                              background:
                              v.accentType === 'primary' ?'var(--color-primary)'
                                : v.accentType === 'accent' ?'var(--color-accent)' :'var(--color-danger)',
                            }}
                          />
                          {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Checklist Panel */}
              <div
                className="animate-on-scroll"
                data-anim={v.flip ? 'left' : 'right'}
                style={{ animationDelay: '0.12s' }}
              >
                <div className="pt-2">
                  <p className="section-label mb-3">Resolution Process</p>
                  <h4 className="text-lg font-800 text-cc-slate mb-1">
                    What Happens Next
                  </h4>
                  <p className="text-sm text-cc-slate-light mb-6">
                    Every case follows a defined sequence. No surprises.
                  </p>

                  {/* Alert note */}
                  {v.alertNote && (
                    <div className="alert-badge mb-6 w-full justify-start gap-2 rounded-lg px-4 py-3 text-xs">
                      <Icon name="ExclamationTriangleIcon" size={14} className="text-cc-danger flex-shrink-0" />
                        <span className="font-500 normal-case tracking-normal text-cc-danger">
                        {v.alertNote}
                      </span>
                    </div>
                  )}

                  {/* Steps */}
                  <div className="checklist-container">
                    {v.steps.map((step, si) => (
                      <div key={step.number} className="checklist-step">
                        <div className={`step-number step-${step.stepType}`}>
                          {step.stepType === 'resolved' ? (
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path
                                d="M3 8 L6.5 11.5 L13 5"
                                stroke="var(--color-green)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeDasharray="24"
                                strokeDashoffset="0"
                              />
                            </svg>
                          ) : (
                            step.number
                          )}
                        </div>
                        <div className="step-content flex-1">
                          <h4>{step.title}</h4>
                          <p>{step.description}</p>
                          {step.badge && (
                            <span className={`deadline-badge deadline-${step.badgeType}`}>
                              {step.badgeType === 'danger' && (
                                <Icon name="ClockIcon" size={10} className="text-cc-danger" />
                              )}
                              {step.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Resolved banner */}
                  <div className="resolved-banner">
                    <Icon name="CheckCircleIcon" size={18} className="text-cc-accent flex-shrink-0" />
                    <div>
                      <p className="text-sm font-700 text-cc-accent">Case Resolved</p>
                      <p className="text-xs text-cc-slate-light">
                        All cases end with a confirmed resolution state. You will receive written confirmation.
                      </p>
                    </div>
                  </div>

                  {/* CTA link */}
                  <div className="mt-5">
                    <a
                      href="#search"
                      className="inline-flex items-center gap-1.5 text-cc-primary-dark font-700 text-sm hover:underline"
                    >
                      <Icon name="MagnifyingGlassIcon" size={14} className="text-cc-primary" />
                      Verify your property status
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default ZigzagViolations;