'use client'

import RevealSection from '@/components/reveal-section'

const competencyGroups = [
  {
    cluster: 'Strategic Leadership',
    skills: [
      'Group HR Strategy',
      'Board & Promoter Advisory',
      'C-Suite Partnership',
      'HR Transformation',
      'Organizational Design',
      'Organizational Effectiveness',
    ],
  },
  {
    cluster: 'People & Culture',
    skills: [
      'Succession Planning',
      'Leadership Development',
      'Executive Coaching',
      'Culture Transformation',
      'Employee Engagement',
      'Change Management',
    ],
  },
  {
    cluster: 'Talent & Performance',
    skills: [
      'Talent Acquisition',
      'Performance Management',
      'Workforce Planning',
      'Learning & Development',
      'Employer Branding',
      'People Analytics',
    ],
  },
  {
    cluster: 'Operations & Compliance',
    skills: [
      'HR Shared Services',
      'HR Digitalization',
      'Compensation & Benefits',
      'Industrial Relations',
      'Labour Law & Compliance',
      'M&A Integration',
    ],
  },
]

export default function CompetenciesSection() {
  return (
    <section
      id="competencies"
      className="py-24 lg:py-32"
      aria-labelledby="competencies-heading"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <RevealSection className="flex items-center gap-4 mb-16">
          <span
            className="text-xs tracking-[0.25em] uppercase font-medium"
            style={{ color: 'var(--gold)' }}
          >
            02
          </span>
          <span
            className="h-px flex-1 max-w-[3rem]"
            style={{ backgroundColor: 'var(--gold)', opacity: 0.5 }}
            aria-hidden="true"
          />
          <h2
            id="competencies-heading"
            className="font-serif text-foreground"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700 }}
          >
            Core Competencies
          </h2>
        </RevealSection>

        {/* Intro line */}
        <RevealSection delay={1}>
          <p className="text-muted-foreground max-w-2xl mb-14 leading-relaxed">
            A breadth of expertise built over three decades — spanning strategic
            board-level HR, operational excellence, and cutting-edge people
            practices.
          </p>
        </RevealSection>

        {/* Competency groups */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {competencyGroups.map((group, gi) => (
            <RevealSection key={gi} delay={(gi + 1) as 1 | 2 | 3 | 4} className="flex flex-col">
              {/* Cluster heading */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="w-6 h-px"
                  style={{ backgroundColor: 'var(--gold)' }}
                  aria-hidden="true"
                />
                <h3
                  className="text-xs tracking-[0.18em] uppercase font-medium"
                  style={{ color: 'var(--gold)' }}
                >
                  {group.cluster}
                </h3>
              </div>

              {/* Skills list */}
              <ul className="flex flex-col gap-2.5" role="list">
                {group.skills.map((skill, si) => (
                  <li
                    key={si}
                    className="flex items-center gap-3 group"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-150"
                      style={{ backgroundColor: 'var(--gold-muted)' }}
                      aria-hidden="true"
                    />
                    <span className="text-sm text-foreground leading-snug">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </RevealSection>
          ))}
        </div>

        {/* Bottom accent bar */}
        <div
          className="mt-16 h-px"
          style={{
            background:
              'linear-gradient(to right, var(--gold), transparent)',
            opacity: 0.3,
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
