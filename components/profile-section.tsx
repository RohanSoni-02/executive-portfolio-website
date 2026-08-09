'use client'

import Image from 'next/image'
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

function AwardBadge({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-start gap-4 px-6 py-5 rounded border w-full ${className}`}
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
  )
}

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

        <div className="flex flex-col gap-12 lg:gap-16">
          {/* Top row — photo + badge | highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-24 items-start">
            <RevealSection delay={1} className="flex flex-col gap-5">
              <figure className="relative">
                <div
                  className="relative overflow-hidden rounded-xl aspect-[5/6]"
                  style={{
                    borderTop: '2px solid var(--gold)',
                    borderLeft: '2px solid var(--gold)',
                  }}
                >
                  <Image
                    src="/Rajesh.JPG"
                    alt="Rajesh Kumar Soni receiving the Best HR Leaders award at CHO Summit 2016, Chennai"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                    style={{ objectPosition: '52% 50%' }}
                    priority
                  />
                  <figcaption
                    className="absolute inset-x-0 bottom-0 px-5 py-3"
                    style={{
                      background:
                        'linear-gradient(to top, oklch(0.12 0.01 245 / 88%) 0%, oklch(0.12 0.01 245 / 45%) 45%, transparent 100%)',
                    }}
                  >
                    <p className="text-white/90 text-sm">Best HR Leader — Dun &amp; Bradstreet</p>
                  </figcaption>
                </div>
              </figure>
            </RevealSection>

            <RevealSection delay={2}>
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {highlights.map((item, i) => (
                    <div
                      key={i}
                      className="self-start p-5 rounded border transition-all duration-200 group"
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
                </div>
                <AwardBadge />
              </div>
            </RevealSection>
          </div>

          {/* Bottom row — quote | bio paragraphs */}
          <RevealSection delay={3}>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-24 items-start pt-4 lg:pt-6 border-t border-border">
            <blockquote
              className="font-serif leading-snug text-foreground"
              style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)', fontWeight: 500 }}
            >
              &ldquo;Trusted advisor to Promoters, the CBO, and the Board —
              translating business strategy into workforce capability.&rdquo;
            </blockquote>

            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '1rem' }}>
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
            </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  )
}
