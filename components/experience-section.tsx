'use client'

import { useState } from 'react'
import RevealSection from '@/components/reveal-section'

const roles = [
  {
    title: 'Group Chief Human Resources Officer / VP – Human Resources',
    company: 'Connect Broadband · Smartping Group · Infodart · Solarix Power · Signotox Tower · Kenstar Home Appliances',
    period: 'November 2009 – Present',
    years: '15+ yrs',
    reportingTo: 'Managing Director / Board',
    sector: 'Telecom · Broadband · IT Services · Consumer Electronics · Digital Business',
    isCurrent: true,
    bullets: [
      'Own and execute Group HR strategy for a 3,000-employee organization, directing 5 HR Heads across every business vertical.',
      'Partner directly with the Board, Promoters, and CBOs on organizational design, restructuring, and growth planning.',
      'Architected and scaled centralized HR shared services across multiple group companies, standardizing policy and process.',
      'Led end-to-end HR integration for multiple mergers and acquisitions, aligning culture, compensation, and organizational structure.',
      'Designed and deployed an enterprise-wide Performance Management System and a leadership competency and succession planning framework.',
      'Directed large-scale executive and leadership hiring, strengthening employer brand across the group.',
      'Own statutory compliance, labour law, and industrial relations across all group entities.',
      'Championed HR technology adoption and digital transformation initiatives group-wide.',
      'Led HR mobilization for new telecom circle launches and customer contact center operations.',
    ],
  },
  {
    title: 'Circle Head – Human Resources',
    company: 'Vodafone Essar',
    period: '2006 – 2009',
    years: '3 yrs',
    reportingTo: null,
    sector: 'Telecom',
    isCurrent: false,
    bullets: [
      'Directed HR operations across Delhi and Punjab telecom circles, later expanding oversight to three North India circles.',
      'Led HR mobilization for two new telecom circle launches.',
      'Strengthened employee engagement and performance management frameworks across the region.',
    ],
  },
  {
    title: 'Manager – Human Resources',
    company: 'HFCL Infotel Limited',
    period: '2005 – 2006',
    years: '1 yr',
    reportingTo: null,
    sector: 'Broadband · Telecom',
    isCurrent: false,
    bullets: [
      'Led HR for broadband and telecom operations, spanning recruitment, employee relations, and compliance.',
      'Designed and implemented psychometric assessment training for the organization.',
    ],
  },
  {
    title: 'Plant HR Manager',
    company: 'Samsung India Electronics',
    period: '2003 – 2005',
    years: '2 yrs',
    reportingTo: null,
    sector: 'Consumer Electronics · Manufacturing',
    isCurrent: false,
    bullets: [
      'Directed HR across three consumer electronics manufacturing plants.',
      'Sustained union-free status across all three plants through proactive, structured employee relations practices.',
      'Completed Six Sigma Green Belt certification while driving plant productivity initiatives.',
    ],
  },
  {
    title: 'Plant HR Manager',
    company: 'Wrigley India Pvt. Ltd.',
    period: '1996 – 2003',
    years: '7 yrs',
    reportingTo: null,
    sector: 'FMCG · Manufacturing',
    isCurrent: false,
    bullets: [
      'Managed complete plant HR and administration for a multinational confectionery manufacturer.',
      'Resolved a major trade union movement, domestic enquiries, and labour court matters single-handedly.',
      'Built HR policy and talent management frameworks from the ground up at plant level.',
    ],
  },
  {
    title: 'HR Officer',
    company: 'Venus Remedies Ltd.',
    period: '1995 – 1996',
    years: '1 yr',
    reportingTo: null,
    sector: 'Pharmaceuticals',
    isCurrent: false,
    bullets: [
      'Started career in plant and corporate HR for a leading North India pharmaceutical company.',
    ],
  },
]

export default function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(0)

  return (
    <section
      id="experience"
      className="py-24 lg:py-32"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <RevealSection className="flex items-center gap-4 mb-16">
          <span
            className="text-xs tracking-[0.25em] uppercase font-medium"
            style={{ color: 'var(--gold)' }}
          >
            03
          </span>
          <span
            className="h-px flex-1 max-w-[3rem]"
            style={{ backgroundColor: 'var(--gold)', opacity: 0.5 }}
            aria-hidden="true"
          />
          <h2
            id="experience-heading"
            className="font-serif text-foreground"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700 }}
          >
            Career Journey
          </h2>
        </RevealSection>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical rail */}
          <div
            className="absolute left-[7px] top-0 bottom-0 w-px hidden md:block"
            style={{ backgroundColor: 'var(--border)' }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-0">
            {roles.map((role, i) => {
              const isOpen = expanded === i
              return (
                <RevealSection key={i} delay={Math.min(i + 1, 6) as 1|2|3|4|5|6} className="relative md:pl-12">
                  {/* Timeline dot */}
                  <div
                    className="absolute left-0 top-6 w-3.5 h-3.5 rounded-full border-2 hidden md:block transition-all duration-300"
                    style={{
                      borderColor: isOpen || role.isCurrent ? 'var(--gold)' : 'var(--border)',
                      backgroundColor: isOpen || role.isCurrent ? 'var(--gold)' : 'var(--background)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Card */}
                  <div
                    className="mb-4 rounded border overflow-hidden transition-all duration-200"
                    style={{
                      backgroundColor: isOpen ? 'var(--surface-elevated)' : 'var(--surface)',
                      borderColor: isOpen ? 'oklch(0.78 0.13 75 / 30%)' : 'var(--border)',
                    }}
                  >
                    {/* Header — always visible, clickable */}
                    <button
                      className="w-full text-left px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 cursor-pointer"
                      onClick={() => setExpanded(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`role-details-${i}`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          {role.isCurrent && (
                            <span
                              className="text-[10px] tracking-[0.15em] uppercase px-2 py-0.5 rounded"
                              style={{
                                backgroundColor: 'oklch(0.78 0.13 75 / 15%)',
                                color: 'var(--gold)',
                              }}
                            >
                              Current
                            </span>
                          )}
                          <span className="text-xs text-muted-foreground tracking-wide">
                            {role.period}
                          </span>
                        </div>
                        <h3 className="font-serif text-foreground text-base lg:text-lg leading-snug" style={{ fontWeight: 600 }}>
                          {role.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 leading-snug">
                          {role.company}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span
                          className="text-xs px-3 py-1 rounded-full border hidden sm:block"
                          style={{
                            borderColor: 'var(--border)',
                            color: 'var(--muted-foreground)',
                          }}
                        >
                          {role.sector}
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="transition-transform duration-300 shrink-0"
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            color: 'var(--gold)',
                          }}
                        >
                          <path
                            d="M3 6l5 5 5-5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </button>

                    {/* Expanded details */}
                    {isOpen && (
                      <div
                        id={`role-details-${i}`}
                        className="px-6 pb-6 border-t"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        {role.reportingTo && (
                          <p className="text-xs text-muted-foreground tracking-wide mt-4 mb-4">
                            Reporting to:{' '}
                            <span style={{ color: 'var(--gold)' }}>
                              {role.reportingTo}
                            </span>
                          </p>
                        )}
                        <ul className="mt-4 flex flex-col gap-3" role="list">
                          {role.bullets.map((point, pi) => (
                            <li key={pi} className="flex items-start gap-3">
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: 'var(--gold)' }}
                                aria-hidden="true"
                              />
                              <span className="text-sm text-muted-foreground leading-relaxed">
                                {point}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </RevealSection>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
