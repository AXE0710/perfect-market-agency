import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import StatsShowcase from "@/components/stats-showcase"
import InstagramShowcase from "@/components/instagram-showcase"
import ProcessFlow from "@/components/process-flow"
import Services from "@/components/services"
import ClientReviews from "@/components/client-reviews"
import CaseStudies from "@/components/case-studies"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navigation />
      <Hero />
      <StatsShowcase />
      <InstagramShowcase />
      <ProcessFlow />
      <Services />
      <CaseStudies />
      <ClientReviews />
      <Contact />
    </main>
  )
}
