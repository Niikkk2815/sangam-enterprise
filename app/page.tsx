import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ClientsSection } from "@/components/clients-section"
import { ServicesSection } from "@/components/services-section"
import { CompletedWorksSection } from "@/components/completed-works-section"
import { WorkspaceSection } from "@/components/workspace-section"
import { AboutSection } from "@/components/about-section"
import { WhyUsSection } from "@/components/why-us-section"
import { CTASection } from "@/components/cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ClientsSection />
      <ServicesSection />
      <CompletedWorksSection />
      <WorkspaceSection />
      <AboutSection />
      <WhyUsSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </main>
  )
}
