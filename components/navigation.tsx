'use client'

import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { label: 'Profile', href: '#profile' },
  { label: 'Competencies', href: '#competencies' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Endorsements', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0

      setScrolled(scrollTop > 40)
      setScrollProgress(progress)
      setShowBackToTop(scrollTop > 600)

      const sectionIds = navLinks.map((l) => l.href.replace('#', ''))
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id)
        if (el && scrollTop >= el.offsetTop - 120) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-background/95 backdrop-blur-md border-b border-border"
        role="banner"
      >
        {/* Scroll progress bar */}
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 h-[2px] transition-none"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: 'var(--gold)',
            opacity: scrolled ? 1 : 0,
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Wordmark + availability badge */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-4 group cursor-pointer"
              aria-label="Back to top"
            >
              <div className="flex flex-col leading-none">
                <span className="font-serif text-base lg:text-lg text-foreground tracking-wide">
                  Rajesh Kumar Soni
                </span>
                <span
                  className="text-xs tracking-[0.18em] uppercase mt-0.5"
                  style={{ color: 'var(--gold)' }}
                >
                  Group CHRO
                </span>
              </div>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
              {navLinks.map((link) => {
                const id = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`relative px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-200 rounded cursor-pointer ${
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-6 rounded"
                        style={{ backgroundColor: 'var(--gold)' }}
                      />
                    )}
                    {link.label}
                  </button>
                )
              })}
              <a
                href="mailto:rksoni1971@gmail.com"
                className="ml-4 px-5 py-2 text-xs tracking-[0.12em] uppercase border rounded transition-colors duration-200"
                style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.backgroundColor = 'var(--gold)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--background)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--gold)'
                }}
              >
                Get in Touch
              </a>
            </nav>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`block h-px w-6 bg-foreground transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-px w-6 bg-foreground transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-6 bg-foreground transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav
            className="md:hidden bg-background/98 backdrop-blur-md border-t border-border px-6 py-6 flex flex-col gap-2"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-2 py-3 text-sm tracking-[0.1em] uppercase text-muted-foreground hover:text-foreground transition-colors border-b border-border cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <a
              href="mailto:rksoni1971@gmail.com"
              className="mt-4 px-4 py-3 text-center text-sm tracking-[0.1em] uppercase border rounded"
              style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
            >
              Get in Touch
            </a>
          </nav>
        )}
      </header>

      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 z-50 w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        style={{
          backgroundColor: 'var(--background)',
          borderColor: 'var(--gold)',
          color: 'var(--gold)',
          boxShadow: '0 4px 16px oklch(0 0 0 / 10%)',
        }}
        aria-label="Back to top"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 12V4M3 9l5-5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  )
}
