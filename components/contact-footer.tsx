'use client'

const contactDetails = [
  {
    label: 'Email',
    value: 'rksoni1971@gmail.com',
    href: 'mailto:rksoni1971@gmail.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91 96460 99000',
    href: 'tel:+919646099000',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16h1z" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'Gurugram / Mohali, India',
    href: null,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/rajesh-soni-24789015',
    href: 'https://linkedin.com/in/rajesh-soni-24789015',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
]

export default function ContactFooter() {
  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 lg:py-32"
        aria-labelledby="contact-heading"
        style={{ backgroundColor: 'var(--surface)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left — CTA copy */}
            <div>
              <div className="flex items-center gap-4 mb-10">
                <span
                  className="text-xs tracking-[0.25em] uppercase font-medium"
                  style={{ color: 'var(--gold)' }}
                >
                  08
                </span>
                <span
                  className="h-px flex-1 max-w-[3rem]"
                  style={{ backgroundColor: 'var(--gold)', opacity: 0.5 }}
                  aria-hidden="true"
                />
                <h2
                  id="contact-heading"
                  className="font-serif text-foreground"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700 }}
                >
                  Get in Touch
                </h2>
              </div>

              <p
                className="font-serif text-foreground text-balance mb-6"
                style={{ fontSize: 'clamp(1.3rem, 2vw, 1.7rem)', fontWeight: 500, lineHeight: 1.35 }}
              >
                Open to Group CHRO, VP-HR, and senior HR leadership opportunities.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
                If you are an executive recruiter, search firm, or hiring
                organization looking for a proven HR leader with board-level
                experience, I welcome the conversation.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:rksoni1971@gmail.com"
                  className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.1em] uppercase font-medium rounded transition-all duration-200"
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
                  Send a message
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a
                  href="/Rajesh Soni HR.pdf"
                  download
                  className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.1em] uppercase font-medium rounded border transition-all duration-200"
                  style={{
                    borderColor: 'var(--border)',
                    color: 'var(--muted-foreground)',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--foreground)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--muted-foreground)'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 2v9M4 8l4 4 4-4M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Download CV
                </a>
              </div>
            </div>

            {/* Right — contact cards */}
            <div className="flex flex-col gap-4">
              {contactDetails.map((item, i) => (
                <div key={i}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-5 p-5 rounded border transition-all duration-200 group"
                      style={{
                        backgroundColor: 'var(--background)',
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
                      <div
                        className="w-10 h-10 rounded flex items-center justify-center shrink-0 transition-colors duration-200"
                        style={{
                          backgroundColor: 'oklch(0.78 0.13 75 / 10%)',
                          color: 'var(--gold)',
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground tracking-wide mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-foreground text-sm font-medium">
                          {item.value}
                        </p>
                      </div>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: 'var(--gold)' }}
                      >
                        <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ) : (
                    <div
                      className="flex items-center gap-5 p-5 rounded border"
                      style={{
                        backgroundColor: 'var(--background)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'oklch(0.78 0.13 75 / 10%)',
                          color: 'var(--gold)',
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground tracking-wide mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-foreground text-sm font-medium">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t py-8"
        style={{ borderColor: 'var(--border)' }}
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-3 text-center sm:text-left">
            <span className="font-serif text-sm text-foreground">
              Rajesh Kumar Soni
            </span>
            <span
              className="hidden sm:block text-muted-foreground"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="text-sm text-muted-foreground">
              Group CHRO · VP Human Resources
            </span>
          </div>
          <p className="text-xs text-muted-foreground text-center sm:text-right">
            Gurugram / Mohali, India &nbsp;·&nbsp; Available for senior HR leadership
            roles
          </p>
        </div>
      </footer>
    </>
  )
}
