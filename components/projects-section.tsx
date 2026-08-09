'use client'

import React from 'react'

const projects = [
  {
    number: '01',
    title: 'Enterprise HR Transformation & Shared Services',
    description:
      'Standardized policy, process, and service delivery across a multi-company group through centralized HR shared services, creating consistency and operational leverage at scale.',
    tags: ['HR Transformation', 'Shared Services', 'Process Design'],
  },
  {
    number: '02',
    title: 'Mergers & Acquisitions Integration',
    description:
      'Led end-to-end HR integration across multiple acquired entities — aligning culture, harmonizing compensation structures, and redesigning organizational hierarchies for seamless post-merger operations.',
    tags: ['M&A Integration', 'Culture', 'Org Design'],
  },
  {
    number: '03',
    title: 'Leadership Competency Framework & Succession Planning',
    description:
      'Built a group-wide leadership competency framework and succession planning system to strengthen bench strength, improve leadership readiness, and ensure continuity across key roles.',
    tags: ['Succession Planning', 'Leadership Development', 'Competency Design'],
  },
  {
    number: '04',
    title: 'Enterprise Performance Management System',
    description:
      'Designed and rolled out a comprehensive performance management framework across the group, linking individual KPIs to business objectives and creating a culture of high-performance accountability.',
    tags: ['Performance Management', 'KPIs', 'Culture'],
  },
  {
    number: '05',
    title: 'HR Digitalization & Large-Scale Talent Acquisition',
    description:
      'Modernized HR technology infrastructure across group companies while simultaneously scaling executive and leadership hiring to fuel rapid organizational growth.',
    tags: ['HR Tech', 'Talent Acquisition', 'Digital Transformation'],
  },
  {
    number: '06',
    title: 'Telecom Circle Launches & Org Restructuring',
    description:
      'Led HR mobilization for new telecom circle launches and contact center operations, rapidly building organizational capability from the ground up in competitive market windows.',
    tags: ['Go-to-Market HR', 'Org Restructuring', 'Telecom'],
  },
]

const certifications = [
  {
    name: 'Certified DMIT Assessor',
    full: 'Dermatoglyphics Multiple Intelligence Test',
    icon: 'brain',
  },
  {
    name: 'Certified Psychometric Assessor',
    full: 'MBTI · DISC · 16PF',
    icon: 'chart',
  },
  {
    name: 'Six Sigma Green Belt',
    full: 'Process Excellence & Quality Management',
    icon: 'sigma',
  },
  {
    name: 'ISO 9000 Lead Auditor',
    full: 'BVQI Certified',
    icon: 'shield',
  },
]

const education = [
  {
    degree: 'MBA – Human Resources',
    detail: 'Master of Business Administration',
  },
  {
    degree: 'LL.B (Labour Laws)',
    detail: 'Bachelor of Laws — specialization in Labour Law',
  },
  {
    degree: 'PG Diploma in PM & IR',
    detail: 'Post Graduate Diploma in Personnel Management & Industrial Relations',
  },
  {
    degree: "Bachelor's Degree with Honours",
    detail: 'Undergraduate — Hons.',
  },
]

function IconBrain() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 5 2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1-5 5 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5-5 2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 5-5Z" />
    </svg>
  )
}
function IconChart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" /><path d="M18 9l-5 5-4-4-3 3" />
    </svg>
  )
}
function IconSigma() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 7H6l6 5-6 5h12" />
    </svg>
  )
}
function IconShield() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

const iconMap: Record<string, () => React.ReactElement> = {
  brain: IconBrain,
  chart: IconChart,
  sigma: IconSigma,
  shield: IconShield,
}

export default function ProjectsSection() {
  return (
    <>
      {/* Leadership Projects */}
      <section
        id="projects"
        className="py-24 lg:py-32"
        aria-labelledby="projects-heading"
        style={{ backgroundColor: 'var(--surface)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span
              className="text-xs tracking-[0.25em] uppercase font-medium"
              style={{ color: 'var(--gold)' }}
            >
              04
            </span>
            <span
              className="h-px flex-1 max-w-[3rem]"
              style={{ backgroundColor: 'var(--gold)', opacity: 0.5 }}
              aria-hidden="true"
            />
            <h2
              id="projects-heading"
              className="font-serif text-foreground"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700 }}
            >
              Leadership Projects
            </h2>
          </div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <article
                key={i}
                className="flex flex-col p-6 rounded border transition-all duration-200 group"
                style={{
                  backgroundColor: 'var(--background)',
                  borderColor: 'var(--border)',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    'oklch(0.78 0.13 75 / 35%)'
                  ;(e.currentTarget as HTMLElement).style.backgroundColor =
                    'var(--surface-elevated)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    'var(--border)'
                  ;(e.currentTarget as HTMLElement).style.backgroundColor =
                    'var(--background)'
                }}
              >
                {/* Number */}
                <span
                  className="font-serif text-4xl font-bold leading-none mb-4 select-none"
                  style={{ color: 'oklch(0.78 0.13 75 / 20%)' }}
                  aria-hidden="true"
                >
                  {p.number}
                </span>

                <h3
                  className="font-serif text-foreground text-base leading-snug mb-3"
                  style={{ fontWeight: 600 }}
                >
                  {p.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {p.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] tracking-wide px-2.5 py-1 rounded-full border"
                      style={{
                        borderColor: 'var(--border)',
                        color: 'var(--muted-foreground)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications + Education combined */}
      <section
        id="education"
        className="py-24 lg:py-32"
        aria-labelledby="education-heading"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Certifications */}
            <div>
              <div className="flex items-center gap-4 mb-12">
                <span
                  className="text-xs tracking-[0.25em] uppercase font-medium"
                  style={{ color: 'var(--gold)' }}
                >
                  05
                </span>
                <span
                  className="h-px flex-1 max-w-[3rem]"
                  style={{ backgroundColor: 'var(--gold)', opacity: 0.5 }}
                  aria-hidden="true"
                />
                <h2
                  id="education-heading"
                  className="font-serif text-foreground"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700 }}
                >
                  Certifications
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {certifications.map((cert, i) => {
                  const Icon = iconMap[cert.icon]
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-5 p-5 rounded border"
                      style={{
                        backgroundColor: 'var(--surface)',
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
                        <Icon />
                      </div>
                      <div>
                        <p
                          className="text-foreground text-sm font-medium leading-snug"
                        >
                          {cert.name}
                        </p>
                        <p className="text-muted-foreground text-xs mt-1 leading-snug">
                          {cert.full}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-4 mb-12">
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
                  className="font-serif text-foreground"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 700 }}
                >
                  Education
                </h2>
              </div>

              <div className="flex flex-col gap-0">
                {education.map((edu, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-6 py-5 border-b last:border-b-0"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {/* Index */}
                    <span
                      className="font-serif text-2xl font-bold shrink-0 leading-none mt-0.5 select-none"
                      style={{ color: 'oklch(0.78 0.13 75 / 25%)' }}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3
                        className="text-foreground text-base leading-snug"
                        style={{ fontWeight: 600 }}
                      >
                        {edu.degree}
                      </h3>
                      <p className="text-muted-foreground text-sm mt-1 leading-snug">
                        {edu.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
