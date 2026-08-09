import CompetenciesSection from '@/components/competencies-section'
import ContactFooter from '@/components/contact-footer'
import ExperienceSection from '@/components/experience-section'
import Hero from '@/components/hero'
import IndustriesStrip from '@/components/industries-strip'
import Navigation from '@/components/navigation'
import ProfileSection from '@/components/profile-section'
import ProjectsSection from '@/components/projects-section'
import TestimonialsSection from '@/components/testimonials-section'

export default function Page() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Hero />
        <IndustriesStrip />
        <ProfileSection />
        <CompetenciesSection />
        <ExperienceSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactFooter />
      </main>
    </>
  )
}
