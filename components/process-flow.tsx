"use client"

import { useInView } from "react-intersection-observer"
import { Sparkles, Target, TrendingUp, Zap } from "lucide-react"

export default function ProcessFlow() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const steps = [
    { icon: Sparkles, title: "Discovery", description: "Analyze your brand & audience" },
    { icon: Target, title: "Strategy", description: "Create viral content roadmap" },
    { icon: Zap, title: "Execution", description: "Launch optimized campaigns" },
    { icon: TrendingUp, title: "Growth", description: "Scale followers & engagement" },
  ]

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Our Growth Process
          </h2>
          <p className="text-lg text-foreground/70">From analysis to explosive growth</p>
        </div>

        {/* Timeline Flow */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="group relative"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(30px)",
                  transition: "all 0.6s ease-out",
                  transitionDelay: `${idx * 0.12}s`,
                }}
              >
                {/* Step number circle */}
                <div className="relative z-20 flex justify-center mb-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/50">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Content card */}
                <div className="bg-card border border-border rounded-xl p-6 text-center group-hover:border-primary/50 group-hover:shadow-lg transition-all duration-300 group-hover:translate-y-[-4px]">
                  <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-foreground/70 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
