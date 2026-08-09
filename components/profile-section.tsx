'use client'

import RevealSection from '@/components/reveal-section'

const highlights = [
  {
    title: 'Board-Level Partner',
    body: 'Direct strategic advisor to the Board, Promoters, and CBO on organizational design, restructuring, and growth planning.',
  },
  {
    title: 'Group-Scale Leadership',
    body: 'Leads a team of 5 HR Heads across every business vertical of a multi-company, 3,000-employee group.',
  },
  {
    title: 'M&A Integration Expert',
    body: 'Delivered end-to-end HR integration across multiple mergers and acquisitions — aligning culture, compensation, and structure.',
  },
  {
    title: 'Union-Free Track Record',
    body: 'Sustained union-free status across multiple manufacturing plants through proactive, structured employee relations.',
  },
  {
    title: 'HR Transformation Architect',
    body: 'Architected and scaled centralized HR shared services, standardizing policy and process across group companies.',
  },
  {
    title: 'Certified Assessor',
    body: 'Certified DMIT and Psychometric Assessor (MBTI, DISC, 16PF), extending HR expertise into executive coaching and behavioral counseling.',
  },
]

export default function ProfileSection() {
  return (
    <section
      id="profile"
      className="py-24 lg:py-32"
      aria-labelledby="profile-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <RevealSection className="flex items-center gap-4 mb-16">
          <span
            className="text-xs tracking-[0.25em] uppercase font-medium"
            style={{ color: 'var(--gold)' }}
          >
            01
          </span>
          <span
            className="h-px flex-1 max-w-[3rem]"
            style={{ backgroundColor: 'var(--gold)', opacity: 0.5 }}
            aria-hidden="true"
          />
          <h2
            id="profile-heading"
            className="font-serif text-foreground"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700 }}
          >
            Executive Profile
          </h2>
        </RevealSection>

        {/* Two-column: quote + highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24">
          {/* Left — summary */}
          <RevealSection delay={1}>
            <blockquote
              className="font-serif leading-snug text-foreground mb-8"
              style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)', fontWeight: 500 }}
            >
              &ldquo;Trusted advisor to Promoters, the CBO, and the Board —
              translating business strategy into workforce capability.&rdquo;
            </blockquote>

            <p className="text-muted-foreground leading-relaxed mb-6" style={{ fontSize: '1rem' }}>
              Group CHRO with 32+ years of progressive Human Resources
              leadership, including 14+ years at the Group CHRO / VP-HR level,
              driving people strategy, organizational transformation, and
              business growth across Telecom, Broadband, IT Services, Consumer
              Electronics, and Manufacturing.
            </p>
            <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '1rem' }}>
              Currently leading HR for a 3,000-employee, multi-company group
              with five HR Heads reporting directly. Recognized for architecting
              HR shared services, leading M&amp;A integration, and building
              people-first, union-free organizations.
            </p>

            {/* Award badge */}
            <div
              className="mt-10 inline-flex items-start gap-4 px-6 py-5 rounded border"
              style={{
                borderColor: 'var(--gold)',
                backgroundColor: 'oklch(0.78 0.13 75 / 5%)',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{ color: 'var(--gold)', flexShrink: 0 }}
              >
                <path
                  d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <p
                  className="text-xs tracking-[0.15em] uppercase mb-1"
                  style={{ color: 'var(--gold)' }}
                >
                  Industry Recognition
                </p>
                <p className="text-foreground text-sm leading-snug">
                  Best HR Award — Dun &amp; Bradstreet
                </p>
              </div>
            </div>
          </RevealSection>

          {/* Right — highlight cards grid */}
          <RevealSection delay={2} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <div
                key={i}
                className="p-5 rounded border transition-all duration-200 group"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    'oklch(0.78 0.13 75 / 40%)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    'var(--border)'
                }}
              >
                <h3
                  className="font-serif text-foreground text-base mb-2 leading-snug"
                  style={{ fontWeight: 600 }}
                >
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </RevealSection>
        </div>
      </div>
    </section>
  )
}
