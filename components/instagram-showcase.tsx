"use client"

import { useState, useEffect, useRef } from "react"
import { useInView } from "react-intersection-observer"
import gsap from "gsap"
import { Heart, MessageCircle, Share2 } from "lucide-react"

const doctorProfiles = [
  {
    id: 1,
    name: "Dr. Aditya Sharma",
    specialty: "Dermatologist",
    handle: "@drsharma_skin",
    followers: "285K",
    engagement: "8.2%",
    image: "/dermatologist-doctor-portrait.jpg",
    thumbnail: "/dermatology-instagram-feed.jpg",
    bgColor: "from-pink-400 to-purple-600",
  },
  {
    id: 2,
    name: "Dr. Priya Patel",
    specialty: "Cardiologist",
    handle: "@heartdocpriya",
    followers: "152K",
    engagement: "7.9%",
    image: "/cardiologist-doctor-female.jpg",
    thumbnail: "/cardiology-instagram-feed.jpg",
    bgColor: "from-red-400 to-pink-600",
  },
  {
    id: 3,
    name: "Dr. Rahul Verma",
    specialty: "Fitness Physician",
    handle: "@fitdoc_rahul",
    followers: "420K",
    engagement: "9.1%",
    image: "/fitness-doctor-male.jpg",
    thumbnail: "/fitness-instagram-feed.jpg",
    bgColor: "from-green-400 to-blue-600",
  },
  {
    id: 4,
    name: "Dr. Neha Singh",
    specialty: "Nutritionist MD",
    handle: "@drnehehealth",
    followers: "198K",
    engagement: "8.5%",
    image: "/nutritionist-doctor.jpg",
    thumbnail: "/nutrition-instagram-feed.jpg",
    bgColor: "from-orange-400 to-yellow-600",
  },
  {
    id: 5,
    name: "Dr. Arjun Khanna",
    specialty: "Surgeon",
    handle: "@surgedr_arjun",
    followers: "310K",
    engagement: "8.7%",
    image: "/surgeon-doctor-male.jpg",
    thumbnail: "/surgery-instagram-feed.jpg",
    bgColor: "from-blue-400 to-indigo-600",
  },
  {
    id: 6,
    name: "Dr. Anjali Kapoor",
    specialty: "Psychologist",
    handle: "@mindhealth_anjali",
    followers: "267K",
    engagement: "9.3%",
    image: "/psychologist-doctor.jpg",
    thumbnail: "/psychology-instagram-feed.jpg",
    bgColor: "from-purple-400 to-indigo-600",
  },
]

function PhoneCard({ profile, index }) {
  const [isHovered, setIsHovered] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const phoneRef = useRef(null)
  const shadowRef = useRef(null)

  useEffect(() => {
    if (!phoneRef.current) return

    const ctx = gsap.context(() => {
      if (inView) {
        gsap.from(phoneRef.current, {
          duration: 0.8,
          opacity: 0,
          y: 40,
          rotationX: -10,
          ease: "back.out",
          delay: index * 0.1,
        })
      }

      const handleMouseEnter = () => {
        setIsHovered(true)
        gsap.to(phoneRef.current, {
          duration: 0.6,
          rotationX: 8,
          rotationY: -15,
          scale: 1.08,
          y: -20,
          ease: "power2.out",
        })
        if (shadowRef.current) {
          gsap.to(shadowRef.current, {
            duration: 0.6,
            scale: 1.3,
            opacity: 0.6,
          })
        }
      }

      const handleMouseLeave = () => {
        setIsHovered(false)
        gsap.to(phoneRef.current, {
          duration: 0.6,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          y: 0,
          ease: "power2.out",
        })
        if (shadowRef.current) {
          gsap.to(shadowRef.current, {
            duration: 0.6,
            scale: 1,
            opacity: 0.3,
          })
        }
      }

      if (phoneRef.current.parentElement) {
        phoneRef.current.parentElement.addEventListener("mouseenter", handleMouseEnter)
        phoneRef.current.parentElement.addEventListener("mouseleave", handleMouseLeave)

        return () => {
          phoneRef.current?.parentElement?.removeEventListener("mouseenter", handleMouseEnter)
          phoneRef.current?.parentElement?.removeEventListener("mouseleave", handleMouseLeave)
        }
      }
    }, phoneRef)

    return () => ctx.revert()
  }, [inView, index])

  return (
    <div ref={ref} className="h-full">
      <div
        className="relative h-full cursor-pointer"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
        }}
      >
        <div ref={phoneRef} style={{ transformStyle: "preserve-3d" }}>
          <div className="bg-black rounded-3xl p-3 shadow-2xl">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-2xl z-20" />
            <div className={`bg-gradient-to-b ${profile.bgColor} rounded-2xl overflow-hidden h-96 relative`}>
              <img
                src={profile.thumbnail || "/placeholder.svg"}
                alt={`${profile.name}'s Instagram`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        src={profile.image || "/placeholder.svg"}
                        alt={profile.name}
                        className="w-10 h-10 rounded-full border-2 border-white shadow-lg"
                      />
                      <div>
                        <p className="font-bold text-white text-sm">{profile.name}</p>
                        <p className="text-gray-300 text-xs">{profile.handle}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-white">
                    <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-2">
                      <div className="text-lg font-bold">{profile.followers}</div>
                      <div className="text-xs text-gray-300">Followers</div>
                    </div>
                    <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-2">
                      <div className="text-lg font-bold">{profile.engagement}</div>
                      <div className="text-xs text-gray-300">Engagement</div>
                    </div>
                    <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-2">
                      <div className="text-lg font-bold">98K</div>
                      <div className="text-xs text-gray-300">Reach/Post</div>
                    </div>
                  </div>
                  <div className="flex justify-around pt-2 border-t border-white/20">
                    <button className="flex items-center gap-1 text-white hover:scale-125 transition-transform duration-200">
                      <Heart className="w-5 h-5 fill-white" />
                    </button>
                    <button className="flex items-center gap-1 text-white hover:scale-125 transition-transform duration-200">
                      <MessageCircle className="w-5 h-5" />
                    </button>
                    <button className="flex items-center gap-1 text-white hover:scale-125 transition-transform duration-200">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
              {isHovered && (
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold z-10 animate-pulse">
                  ✨ Growing
                </div>
              )}
            </div>
          </div>
        </div>
        <div
          ref={shadowRef}
          className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-3/4 h-6 bg-black/20 rounded-full blur-xl"
          style={{
            transition: "all 0.6s cubic-bezier(0.23, 1, 0.320, 1)",
          }}
        />
      </div>
    </div>
  )
}

export default function InstagramShowcase() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="showcase"
      className="py-24 bg-gradient-to-b from-background via-background to-secondary/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <h2
            className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s ease-out",
            }}
          >
            Doctor Influencers We Manage
          </h2>
          <p
            className="text-lg text-foreground/70 max-w-2xl mx-auto text-pretty"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s ease-out",
              transitionDelay: "0.1s",
            }}
          >
            From 100K to 1M+ followers, our doctor clients are leading voices in healthcare social media.
          </p>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          style={{
            perspective: "1200px",
            transformStyle: "preserve-3d",
          }}
        >
          {doctorProfiles.map((profile, idx) => (
            <PhoneCard key={profile.id} profile={profile} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
