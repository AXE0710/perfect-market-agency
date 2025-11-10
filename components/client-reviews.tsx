"use client"

import { useInView } from "react-intersection-observer"
import { Star } from "lucide-react"

interface ReviewItemProps {
  review: {
    name: string
    role: string
    content: string
    rating: number
    image: string
  }
  index: number
}

function ReviewCard({ review, index }: ReviewItemProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <div
      ref={ref}
      className="group glass backdrop-blur-lg border border-border/50 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s ease-out",
        transitionDelay: inView ? `${index * 0.1}s` : "0s",
      }}
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star
            key={i}
            className="w-5 h-5 fill-primary text-primary group-hover:scale-110 transition-transform duration-300"
            style={{ transitionDelay: `${i * 50}ms` }}
          />
        ))}
      </div>

      <p className="text-foreground/80 leading-relaxed mb-6 min-h-20">"{review.content}"</p>

      <div className="flex items-center gap-4 pt-6 border-t border-border/50 group-hover:translate-x-1 transition-transform duration-300">
        <img
          src={review.image || "/placeholder.svg"}
          alt={review.name}
          className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20"
        />
        <div>
          <p className="font-semibold text-foreground">{review.name}</p>
          <p className="text-sm text-foreground/60">{review.role}</p>
        </div>
      </div>
    </div>
  )
}

export default function ClientReviews() {
  const reviews = [
    {
      name: "Dr. Sarah Chen",
      role: "Dermatology Practice Owner",
      content:
        "Their branding strategy tripled our patient inquiries within 6 months. Professional, ethical, and results-driven.",
      rating: 5,
      image: "/professional-woman.png",
    },
    {
      name: "Dr. Michael Rodriguez",
      role: "Cardiovascular Specialist",
      content: "Outstanding work on our online reputation. They truly understand healthcare marketing compliance.",
      rating: 5,
      image: "/professional-man.png",
    },
    {
      name: "Dr. Emma Watson",
      role: "Pediatric Clinic Director",
      content:
        "Exceptional attention to detail and healthcare regulations. Our patient testimonials increased significantly.",
      rating: 5,
      image: "/professional-woman-portrait.jpg",
    },
    {
      name: "Dr. David Kim",
      role: "Orthopedic Surgeon",
      content: "The team's expertise in medical marketing is unmatched. Our brand presence is now industry-leading.",
      rating: 5,
      image: "/professional-man-portrait.jpg",
    },
    {
      name: "Dr. Lisa Anderson",
      role: "Family Medicine Clinic",
      content: "Their content strategy positioned us as community health leaders. Patient acquisition improved 250%.",
      rating: 5,
      image: "/professional-woman-business.jpg",
    },
    {
      name: "Dr. James Thompson",
      role: "Surgical Center Director",
      content: "Top-tier branding professionals who understand medical practice challenges. Highly recommended.",
      rating: 5,
      image: "/professional-man-business.jpg",
    },
  ]

  const { ref: headerRef, inView: headerInView } = useInView({ triggerOnce: true })

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-background to-secondary/10 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={headerRef} className="text-center mb-16">
          <h2
            className={`text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance transition-all duration-700 ${headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            Trusted by Healthcare Leaders
          </h2>
          <p
            className={`text-lg text-foreground/70 max-w-2xl mx-auto text-pretty transition-all duration-700 delay-200 ${headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            See how we've transformed medical practices across the country.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reviews.map((review, index) => (
            <ReviewCard key={index} review={review} index={index} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 glass backdrop-blur-lg border border-border/50 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
          {[
            { value: "500+", label: "Healthcare Brands Served" },
            { value: "98%", label: "Client Satisfaction Rate" },
            { value: "4.9/5", label: "Average Rating" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center group cursor-pointer">
              <p className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </p>
              <p className="text-foreground/70 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
