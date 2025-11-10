"use client"

import { useInView } from "react-intersection-observer"
import { ArrowUpRight } from "lucide-react"

export default function CaseStudies() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const cases = [
    {
      title: "From Zero to Viral",
      doctor: "Dr. Sharma",
      metric: "285K Followers",
      before: "5K",
      growth: "5,700%",
      image: "/dermatology-instagram-feed.jpg",
      color: "from-pink-500 to-purple-600",
    },
    {
      title: "Healthcare Authority Built",
      doctor: "Dr. Priya",
      metric: "152K Followers",
      before: "2K",
      growth: "7,500%",
      image: "/cardiology-instagram-feed.jpg",
      color: "from-red-500 to-pink-600",
    },
    {
      title: "Fitness Influencer Empire",
      doctor: "Dr. Rahul",
      metric: "420K Followers",
      before: "10K",
      growth: "4,100%",
      image: "/fitness-instagram-feed.jpg",
      color: "from-green-500 to-blue-600",
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-secondary/20 to-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Success Stories
          </h2>
          <p className="text-lg text-foreground/70">Real results from real doctor clients</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((caseStudy, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "scale(1)" : "scale(0.8)",
                transition: "all 0.6s ease-out",
                transitionDelay: `${idx * 0.15}s`,
              }}
            >
              {/* Background image */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={caseStudy.image || "/placeholder.svg"}
                  alt={caseStudy.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-96 flex flex-col justify-end p-8 text-white">
                <div className="transform group-hover:translate-y-[-12px] transition-transform duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{caseStudy.title}</h3>
                      <p className="text-white/80">{caseStudy.doctor}</p>
                    </div>
                    <div className={`bg-gradient-to-br ${caseStudy.color} p-3 rounded-full`}>
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
                    <div>
                      <p className="text-sm text-white/70">Current</p>
                      <p className="text-lg font-bold">{caseStudy.metric}</p>
                    </div>
                    <div>
                      <p className="text-sm text-white/70">From</p>
                      <p className="text-lg font-bold">{caseStudy.before}</p>
                    </div>
                    <div>
                      <p className="text-sm text-white/70">Growth</p>
                      <p className="text-lg font-bold text-green-400">{caseStudy.growth}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
