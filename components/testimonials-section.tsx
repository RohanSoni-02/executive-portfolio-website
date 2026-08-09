'use client'

import { useState } from 'react'
import RevealSection from '@/components/reveal-section'

const testimonials = [
  {
    quote:
      'Rajesh has been the backbone of our people strategy across every major business transition — from acquisitions to new market entries. His ability to align HR with board-level priorities is exceptional. He delivers results while keeping culture intact.',
    name: 'Promoter & Managing Director',
    company: 'Smartping Group',
    relation: 'Direct Reporting Line',
  },
  {
    quote:
      'Very few HR leaders operate at the intersection of strategic vision and operational precision the way Rajesh does. He built our HR shared services from scratch and transformed how we manage talent across 3,000 employees. A truly board-ready CHRO.',
    name: 'Chief Business Officer',
    company: 'Connect Broadband',
    relation: 'Executive Peer',
  },
  {
    quote:
      'Working with Rajesh on our M&A integration was a masterclass in people-first transformation. He navigated culture, compensation harmonization, and org redesign simultaneously — with zero disruption to business continuity.',
    name: 'Senior Business Leader',
    company: 'Vodafone Essar',
    relation: 'Cross-Functional Collaborator',
  },
  {
    quote:
      'Rajesh transformed our HR function at Samsung India Electronics, implementing strategic initiatives that significantly improved employee engagement and talent retention across our manufacturing and R&D operations. His partnership with business leaders was instrumental in driving our growth agenda.',
    name: 'Director',
    company: 'Samsung India Electronics',
    relation: 'Business Partner',
  },
  {
    quote:
      'Rajesh single-handedly resolved a major trade union situation at our plant — with professionalism, legal acumen, and genuine empathy for workers. That experience showed me the caliber of leader he is.',
    name: 'Plant General Manager',
    company: 'Wrigley India Pvt. Ltd.',
    relation: 'Senior Colleague',
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const current = testimonials[active]

  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32"
      aria-labelledby="testimonials-heading"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <RevealSection className="flex items-center gap-4 mb-16">
          <span
            className="text-xs tracking-[0.25em] uppercase font-medium"
            style={{ color: 'var(--gold)' }}
          >
            06
          </span>
          <span
            className="h-px flex-1 max-w-[3rem]"
            style={{ backgroundColor: 'var(--gold)', opacity: 0.5 }}
            aria-hidden="true"
          />
          <h2
            id="testimonials-heading"
            className="font-serif text-foreground"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700 }}
          >
            Endorsements
          </h2>
        </RevealSection>

        <RevealSection delay={1} className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-20 items-start">
          {/* Active testimonial */}
          <div>
            {/* Large quote mark */}
            <div
              className="font-serif leading-none mb-6 select-none"
              style={{
                fontSize: '5rem',
                color: 'var(--gold)',
                lineHeight: 0.7,
                opacity: 0.35,
              }}
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <blockquote>
              <p
                className="font-serif text-foreground leading-snug mb-10 text-balance"
                style={{ fontSize: 'clamp(1.2rem, 2vw, 1.65rem)', fontWeight: 500 }}
              >
                {current.quote}
              </p>
              <footer>
                <div
                  className="h-px w-10 mb-6"
                  style={{ backgroundColor: 'var(--gold)' }}
                  aria-hidden="true"
                />
                <cite className="not-italic">
                  <span
                    className="block text-foreground text-sm font-semibold tracking-wide"
                  >
                    {current.name}
                  </span>
                  <span className="block text-muted-foreground text-xs tracking-wide mt-1">
                    {current.company}
                  </span>
                  <span
                    className="inline-block text-[10px] tracking-[0.15em] uppercase mt-2 px-2.5 py-1 rounded-full border"
                    style={{
                      borderColor: 'oklch(0.62 0.13 65 / 30%)',
                      color: 'var(--gold)',
                      backgroundColor: 'oklch(0.62 0.13 65 / 6%)',
                    }}
                  >
                    {current.relation}
                  </span>
                </cite>
              </footer>
            </blockquote>
          </div>

          {/* Selector list */}
          <div className="flex flex-col gap-3" role="list" aria-label="Testimonial selector">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                role="listitem"
                aria-pressed={active === i}
                className="text-left p-4 rounded border transition-all duration-200 cursor-pointer"
                style={{
                  backgroundColor: active === i ? 'var(--surface-elevated)' : 'transparent',
                  borderColor: active === i ? 'oklch(0.62 0.13 65 / 40%)' : 'var(--border)',
                }}
              >
                <div className="flex items-start gap-3">
                  {/* Indicator dot */}
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-200"
                    style={{
                      backgroundColor: active === i ? 'var(--gold)' : 'var(--border)',
                      transform: active === i ? 'scale(1.5)' : 'scale(1)',
                    }}
                    aria-hidden="true"
                  />
                  <div>
                    <p
                      className="text-sm font-medium leading-snug transition-colors duration-200"
                      style={{ color: active === i ? 'var(--foreground)' : 'var(--muted-foreground)' }}
                    >
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.company}</p>
                  </div>
                </div>
              </button>
            ))}

            {/* Note about endorsements */}
            <p className="text-[11px] text-muted-foreground leading-relaxed mt-3 px-1" style={{ opacity: 0.65 }}>
              Endorsements reflect professional relationships built across 32+ years. Full references available upon request.
            </p>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}
