"use client"

import { useInView } from "react-intersection-observer"
import { Heart, Shield, Zap, Users, Smartphone, Sparkles } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Medical Branding",
    description: "Authentic brand stories that resonate with patients and build lasting trust in healthcare.",
    gradient: "from-pink-500/20 to-rose-500/20",
  },
  {
    icon: Shield,
    title: "Reputation Management",
    description: "Protect and enhance your practice's online presence with strategic review management.",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Zap,
    title: "Digital Strategy",
    description: "Comprehensive digital marketing tailored to healthcare regulations and patient needs.",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    icon: Users,
    title: "Patient Engagement",
    description: "Build community through meaningful patient relationships and engagement strategies.",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    icon: Smartphone,
    title: "Content Creation",
    description: "Educational content that positions you as a trusted healthcare authority.",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    icon: Sparkles,
    title: "Social Media Growth",
    description: "Strategic Instagram management to grow your following and patient base exponentially.",
    gradient: "from-fuchsia-500/20 to-pink-500/20",
  },
]

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div
      ref={ref}
      className="group"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.6s ease-out",
        transitionDelay: inView ? `${index * 0.1}s` : "0s",
      }}
    >
      <div
        className={`relative bg-gradient-to-br ${service.gradient} border border-border/50 rounded-2xl p-6 sm:p-8 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 overflow-hidden group-hover:translate-y-[-8px] min-h-full flex flex-col`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent group-hover:from-white/40 transition-all duration-300 pointer-events-none" />

        <div className="relative z-10 flex-1 flex flex-col">
          <div className="mb-6 inline-block">
            <div className="w-14 h-14 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:shadow-xl group-hover:shadow-primary/30 transition-all duration-300 transform group-hover:scale-110">
              <service.icon className="w-7 h-7 text-primary" />
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
            {service.title}
          </h3>
          <p className="text-foreground/70 leading-relaxed text-sm sm:text-base mb-6 flex-1">{service.description}</p>

          <div className="inline-flex items-center text-primary font-semibold group-hover:gap-2 transition-all duration-300 text-sm sm:text-base">
            Learn More
            <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto text-pretty">
            Comprehensive solutions to transform your medical practice into a thriving digital brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
