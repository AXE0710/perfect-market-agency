"use client"

import { useState } from "react"
import { useInView } from "react-intersection-observer"
import { ExternalLink, ArrowUpRight } from "lucide-react"

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all")
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const projects = [
    {
      id: 1,
      title: "Dr. Sarah's Dermatology Rebrand",
      category: "branding",
      description: "Complete brand transformation increasing patient inquiries by 180%.",
      image: "/dermatology-clinic-branding.jpg",
      tags: ["Branding", "Web Design"],
    },
    {
      id: 2,
      title: "Cardiology Practice Digital Presence",
      category: "development",
      description: "Patient portal and appointment system for 500+ patient base.",
      image: "/cardiology-clinic-website.jpg",
      tags: ["Development", "Patient Portal"],
    },
    {
      id: 3,
      title: "Pediatric Clinic Brand Identity",
      category: "branding",
      description: "Complete brand system including logo, guidelines, and materials.",
      image: "/pediatric-clinic-branding.jpg",
      tags: ["Branding", "Design System"],
    },
    {
      id: 4,
      title: "Multi-Specialty Medical Center",
      category: "development",
      description: "Unified platform for 15+ specialist practices.",
      image: "/medical-center-website.png",
      tags: ["Development", "Platform"],
    },
    {
      id: 5,
      title: "Healthcare Marketing Campaign",
      category: "marketing",
      description: "Digital campaign reaching 100k+ patients and growing.",
      image: "/healthcare-marketing.png",
      tags: ["Marketing", "Strategy"],
    },
    {
      id: 6,
      title: "Telemedicine Platform",
      category: "development",
      description: "HIPAA-compliant telehealth solution for remote consultations.",
      image: "/telemedicine-platform.jpg",
      tags: ["Development", "Healthcare Tech"],
    },
  ]

  const filters = [
    { label: "All Work", value: "all" },
    { label: "Branding", value: "branding" },
    { label: "Development", value: "development" },
    { label: "Marketing", value: "marketing" },
  ]

  const filteredProjects = activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter)

  return (
    <section
      id="portfolio"
      className="py-24 bg-gradient-to-b from-background via-background to-secondary/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Portfolio Showcase
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-pretty">
            Transforming healthcare brands and practices.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 transform ${
                activeFilter === filter.value
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/30 scale-105"
                  : "glass border-border/50 text-foreground hover:border-primary/50 hover:shadow-md"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="group"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(30px)",
                transition: "all 0.6s ease-out",
                transitionDelay: `${idx * 0.1}s`,
              }}
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 group-hover:translate-y-[-8px]">
                <div className="relative h-48 overflow-hidden bg-secondary/10">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-3 rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all transform hover:scale-110 active:scale-95">
                      <ArrowUpRight className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 text-sm mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20 group-hover:bg-primary/20 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all duration-300 group-hover:translate-x-1"
                  >
                    View Case Study
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
