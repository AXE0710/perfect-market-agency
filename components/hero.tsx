"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ArrowRight, Instagram, TrendingUp, Users, Zap } from "lucide-react"

export default function Hero() {
  const containerRef = useRef(null)
  const titleRef = useRef(null)
  const canvasRef = useRef(null)
  const statsRef = useRef([])

  useEffect(() => {
    // Animate canvas background
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext("2d")
      if (ctx) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        let time = 0
        const animate = () => {
          time += 0.01
          ctx.clearRect(0, 0, canvas.width, canvas.height)

          // Draw animated gradient waves
          const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
          gradient.addColorStop(0, `rgba(139, 92, 246, ${0.05 + Math.sin(time) * 0.03})`)
          gradient.addColorStop(0.5, `rgba(168, 85, 247, ${0.02 + Math.cos(time) * 0.02})`)
          gradient.addColorStop(1, `rgba(147, 51, 234, ${0.05 + Math.sin(time + 1) * 0.03})`)

          ctx.fillStyle = gradient
          ctx.fillRect(0, 0, canvas.width, canvas.height)

          // Draw animated waves
          ctx.strokeStyle = `rgba(139, 92, 246, ${0.1 + Math.sin(time) * 0.05})`
          ctx.lineWidth = 2
          ctx.beginPath()

          for (let x = 0; x < canvas.width; x += 5) {
            const y =
              (canvas.height / 2 + Math.sin((x + time * 100) / 50) * 50 + Math.cos((x + time * 80) / 60) * 40) *
              (1 + Math.sin(time) * 0.1)
            if (x === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.stroke()

          requestAnimationFrame(animate)
        }
        animate()
      }
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll("span")
        gsap.from(chars, {
          duration: 0.6,
          opacity: 0,
          y: 40,
          stagger: 0.04,
          ease: "back.out",
          delay: 0.2,
        })
      }

      statsRef.current.forEach((stat, index) => {
        if (stat) {
          gsap.from(stat, {
            duration: 0.8,
            opacity: 0,
            scale: 0.9,
            y: 30,
            delay: 0.4 + index * 0.1,
            ease: "back.out",
          })
        }
      })

      const buttons = containerRef.current?.querySelectorAll("button")
      buttons?.forEach((btn) => {
        btn.addEventListener("mouseenter", () => {
          gsap.to(btn, {
            duration: 0.3,
            scale: 1.05,
            boxShadow: "0 20px 40px rgba(139, 92, 246, 0.4)",
          })
        })
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, {
            duration: 0.3,
            scale: 1,
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
          })
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16 bg-background"
    >
      <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="flex flex-col gap-6 sm:gap-8">
            <div className="inline-flex items-center gap-2 w-fit glass px-4 py-2 rounded-full">
              <TrendingUp className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-xs sm:text-sm font-medium text-secondary-foreground">
                Trusted by 50+ Doctor Influencers
              </span>
            </div>

            <div>
              <h1
                ref={titleRef}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-4 text-balance"
              >
                {"Doctor Influencers Amplified".split("").map((char, i) => (
                  <span key={i} className="inline-block">
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-foreground/70 leading-relaxed max-w-lg text-pretty">
                Perfect Video Agency manages and grows Instagram accounts for healthcare professionals. From content
                strategy to viral growth, we build authentic doctor brands with millions of engaged followers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group transform active:scale-95 text-sm sm:text-base">
                Grow Your Instagram
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="border-2 border-primary text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-primary/5 transition-all duration-300 hover:shadow-md text-sm sm:text-base">
                View Success Stories
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2 sm:pt-6">
              {[
                { icon: Instagram, label: "Instagram Expert", value: "50+" },
                { icon: Users, label: "Doctor Clients", value: "1.2M+" },
                { icon: TrendingUp, label: "Avg Growth", value: "300%" },
                { icon: Zap, label: "Engagement Rate", value: "8.5%" },
              ].map((feature, i) => (
                <div
                  key={feature.label}
                  ref={(el) => (statsRef.current[i] = el)}
                  className="flex flex-col gap-2 p-3 sm:p-4 rounded-lg glass hover:border-primary/50 transition-all duration-300 group hover:translate-y-[-2px]"
                >
                  <div className="flex items-center gap-2">
                    <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:scale-125 transition-transform duration-300" />
                    <span className="text-xs sm:text-sm font-medium text-foreground/80">{feature.label}</span>
                  </div>
                  <span className="text-lg sm:text-xl font-bold text-primary">{feature.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:flex flex-col gap-4 items-center justify-center">
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="col-span-2 h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-md border border-primary/30 flex items-center justify-center overflow-hidden group hover:scale-105 transition-transform duration-300">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">1.2M+</div>
                  <div className="text-sm text-foreground/70">Total Followers Managed</div>
                </div>
              </div>

              {[
                {
                  name: "Dr. Sarah Medical",
                  followers: "456K",
                  engagement: "8.2%",
                  color: "from-pink-400 to-red-500",
                },
                {
                  name: "Dr. James Health",
                  followers: "234K",
                  engagement: "7.9%",
                  color: "from-blue-400 to-purple-500",
                },
              ].map((doctor, i) => (
                <div
                  key={doctor.name}
                  className={`h-40 rounded-xl bg-gradient-to-br ${doctor.color} p-4 text-white flex flex-col justify-between group hover:scale-105 transition-transform duration-300`}
                >
                  <div>
                    <div className="text-sm font-semibold">{doctor.name}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{doctor.followers}</div>
                    <div className="text-xs opacity-80">Engagement: {doctor.engagement}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
