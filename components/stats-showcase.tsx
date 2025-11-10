"use client"

import { useInView } from "react-intersection-observer"

export default function StatsShowcase() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const stats = [
    { value: "50+", label: "Doctor Clients", color: "from-pink-500 to-purple-600" },
    { value: "8M+", label: "Total Followers", color: "from-purple-500 to-blue-600" },
    { value: "15%", label: "Avg Growth/Month", color: "from-blue-500 to-cyan-600" },
    { value: "98%", label: "Satisfaction Rate", color: "from-cyan-500 to-emerald-600" },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.6s ease-out",
                transitionDelay: `${idx * 0.15}s`,
              }}
            >
              <div
                className={`relative bg-gradient-to-br ${stat.color} p-8 rounded-2xl overflow-hidden cursor-pointer group-hover:scale-105 transition-transform duration-300`}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-5xl md:text-6xl font-black text-white mb-2 font-mono">{stat.value}</div>
                  <div className="text-white/90 font-semibold text-lg">{stat.label}</div>
                </div>

                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/20 group-hover:border-white/40 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
