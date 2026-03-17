import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '../components/AppLayout'
import { NAV } from '../content/site'
import { useActiveSection } from '../lib/useActiveSection'
import { BlogSection } from '../sections/BlogSection'
import { ClientsSection } from '../sections/ClientsSection'
import { ContactSection } from '../sections/ContactSection'
import { Hero } from '../sections/Hero'
import { PageFooter } from '../sections/PageFooter'
import { PortfolioSection } from '../sections/PortfolioSection'
import { ResumeSection } from '../sections/ResumeSection'
import { ServicesSection } from '../sections/ServicesSection'
import { TestimonialsSection } from '../sections/TestimonialsSection'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const sectionIds = NAV.map((n) => n.id)
  const activeId = useActiveSection(sectionIds)

  return (
    <AppLayout activeId={activeId}>
      <Hero />
      <ServicesSection />
      <PortfolioSection />
      <ResumeSection />
      <TestimonialsSection />
      <ClientsSection />
      <BlogSection />
      <ContactSection />
      <PageFooter />
    </AppLayout>
  )
}
