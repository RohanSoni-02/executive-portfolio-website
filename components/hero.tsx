'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = lineRef.current
    if (!el) return
    el.style.width = '0%'
    const timer = setTimeout(() => {
      el.style.transition = 'width 1.4s cubic-bezier(0.22, 1, 0.36, 1)'
      el.style.width = '100%'
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col justify-end pb-20 lg:pb-28 overflow-hidden"
      aria-label="Hero"
    >
      {/* Background grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0 0 0 / 4%) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0 0 0 / 4%) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Subtle radial glow top-right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at top right, oklch(0.62 0.13 65 / 10%), transparent 65%)',
        }}
      />

      {/* Large decorative index number */}
      <div
        className="absolute top-28 right-6 lg:right-16 select-none pointer-events-none"
        aria-hidden="true"
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(180px, 20vw, 320px)',
          lineHeight: 1,
          color: 'oklch(0 0 0 / 4%)',
          fontWeight: 700,
          letterSpacing: '-0.04em',
        }}
      >
        HR
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8 animate-fade-in-up">
          <span
            className="block h-px w-12"
            style={{ backgroundColor: 'var(--gold)' }}
            aria-hidden="true"
          />
          <span
            className="text-xs tracking-[0.25em] uppercase"
            style={{ color: 'var(--gold)' }}
          >
            Group Chief Human Resources Officer
          </span>
        </div>

        {/* Name */}
        <h1
          className="font-serif text-foreground text-balance animate-fade-in-up delay-100"
          style={{
            fontSize: 'clamp(3rem, 7vw, 7rem)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            fontWeight: 700,
          }}
        >
          Rajesh
          <br />
          Kumar Soni
        </h1>

        {/* Animated rule */}
        <div
          ref={lineRef}
          className="my-8 h-px"
          style={{
            background:
              'linear-gradient(to right, var(--gold), oklch(0 0 0 / 8%))',
          }}
          aria-hidden="true"
        />

        {/* Tagline + quick stats row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <p
            className="text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up delay-200"
            style={{ fontSize: 'clamp(1rem, 1.4vw, 1.2rem)' }}
          >
            32+ years of progressive HR leadership. Trusted advisor to Promoters
            and the Board. Driving people strategy, organizational
            transformation, and business growth across multi-company groups.
          </p>

          {/* Stat pills */}
          <div className="flex gap-8 shrink-0 animate-fade-in-up delay-300">
            {[
              { value: '32+', label: 'Years Experience' },
              { value: '14+', label: 'Years at Group CHRO Level' },
              { value: '3,000', label: 'Employees Led' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-start">
                <span
                  className="font-serif leading-none"
                  style={{
                    fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                    color: 'var(--gold)',
                    fontWeight: 700,
                  }}
                >
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground tracking-wide mt-1 max-w-[100px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA row */}
        <div className="flex flex-wrap items-center gap-4 mt-10 animate-fade-in-up delay-400">
          <a
            href="mailto:rksoni1971@gmail.com"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-[0.1em] uppercase font-medium transition-all duration-200 rounded"
            style={{
              backgroundColor: 'var(--gold)',
              color: 'var(--background)',
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.opacity = '0.88'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.opacity = '1'
            }}
          >
            Reach Out
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 8h12M9 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <a
            href="https://linkedin.com/in/rajesh-soni-24789015"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-[0.1em] uppercase font-medium border rounded transition-colors duration-200 text-muted-foreground hover:text-foreground"
            style={{ borderColor: 'var(--border)' }}
          >
            LinkedIn
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          <a
            href="/Rajesh Soni HR.pdf"
            download
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm tracking-[0.1em] uppercase font-medium border rounded transition-colors duration-200 text-muted-foreground hover:text-foreground"
            style={{ borderColor: 'var(--border)' }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 2v9M4 8l4 4 4-4M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download CV
          </a>

          <button
            onClick={() => {
              const el = document.getElementById('experience')
              el?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-wide cursor-pointer"
          >
            View full career
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 2v12M3 9l5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
