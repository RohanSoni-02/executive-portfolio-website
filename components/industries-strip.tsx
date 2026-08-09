'use client'

import RevealSection from '@/components/reveal-section'

const industries = [
  { label: 'Telecom', icon: '📡' },
  { label: 'Broadband & IT', icon: '🌐' },
  { label: 'Consumer Electronics', icon: '📺' },
  { label: 'Manufacturing', icon: '🏭' },
  { label: 'FMCG', icon: '🏪' },
  { label: 'Pharmaceuticals', icon: '💊' },
  { label: 'Digital Business', icon: '💻' },
]

// No emojis — use simple inline SVGs
function IndustryIcon({ type }: { type: string }) {
  const icons: Record<string, JSX.Element> = {
    telecom: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />
      </svg>
    ),
    broadband: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    electronics: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="20" height="15" rx="2" /><polyline points="17 2 12 7 7 2" />
      </svg>
    ),
    manufacturing: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 20h20M4 20V10l4-4 4 4 4-4 4 4v10" />
      </svg>
    ),
    fmcg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    pharma: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10.5 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H20a2 2 0 0 1 2 2v3" /><circle cx="18" cy="18" r="3" /><path d="M18 15v3M15 18h3M18 21v-1" />
      </svg>
    ),
    digital: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
  }
  return icons[type] ?? null
}

const industryData = [
  { label: 'Telecom', key: 'telecom' },
  { label: 'Broadband & IT Services', key: 'broadband' },
  { label: 'Consumer Electronics', key: 'electronics' },
  { label: 'Manufacturing', key: 'manufacturing' },
  { label: 'FMCG', key: 'fmcg' },
  { label: 'Pharmaceuticals', key: 'pharma' },
  { label: 'Digital Business', key: 'digital' },
]

const valuePillars = [
  {
    number: 'I',
    heading: 'Board-Level Strategic Partner',
    body: 'Decades of direct advisory to Promoters, Managing Directors, and Boards - translating growth ambition into workforce strategy and organizational design.',
  },
  {
    number: 'II',
    heading: 'Multi-Business Group Operator',
    body: 'Proven at leading HR across 5+ simultaneous business verticals at scale, driving consistency, compliance, and cultural cohesion group-wide.',
  },
  {
    number: 'III',
    heading: 'End-to-End People Architect',
    body: 'From M&A integration and shared services to succession planning and HR digitalization — builds the full people infrastructure that sustains high-growth organizations.',
  },
]

export default function IndustriesStrip() {
  return (
    <section
      aria-label="Industries and value proposition"
      style={{ backgroundColor: 'oklch(0.96 0.012 245)' }}
    >
      {/* Industry ticker bar */}
      <div
        className="py-5 border-b"
        style={{ borderColor: 'oklch(0.18 0.012 245 / 10%)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <span
              className="text-[10px] tracking-[0.22em] uppercase shrink-0 mr-2"
              style={{ color: 'oklch(0.46 0.014 245)' }}
            >
              Industries
            </span>
            {industryData.map((ind, i) => (
              <div key={i} className="flex items-center gap-2">
                <span style={{ color: 'var(--gold)' }}>
                  <IndustryIcon type={ind.key} />
                </span>
                <span
                  className="text-xs tracking-wide whitespace-nowrap"
                  style={{ color: 'oklch(0.28 0.014 245)' }}
                >
                  {ind.label}
                </span>
                {i < industryData.length - 1 && (
                  <span
                    className="ml-4 hidden sm:block w-px h-3 self-center"
                    style={{ backgroundColor: 'oklch(0.18 0.012 245 / 20%)' }}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Value pillars */}
      <div className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealSection className="mb-12">
            <p
              className="text-xs tracking-[0.25em] uppercase"
              style={{ color: 'var(--gold)' }}
            >
              What I Bring
            </p>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {valuePillars.map((pillar, i) => (
              <RevealSection key={i} delay={(i + 1) as 1 | 2 | 3}>
                <div
                  className="border-t pt-8"
                  style={{ borderColor: 'oklch(0.18 0.012 245 / 18%)' }}
                >
                  {/* Roman numeral */}
                  <span
                    className="font-serif text-5xl font-bold block mb-6 leading-none select-none"
                    style={{ color: 'oklch(0.18 0.012 245 / 8%)' }}
                    aria-hidden="true"
                  >
                    {pillar.number}
                  </span>
                  <h3
                    className="font-serif text-lg leading-snug mb-4"
                    style={{ color: 'oklch(0.18 0.012 245)', fontWeight: 600 }}
                  >
                    {pillar.heading}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'oklch(0.40 0.014 245)' }}
                  >
                    {pillar.body}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
