"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Mail, Phone, MapPin, Send, Sparkles, CheckCircle } from "lucide-react"
import gsap from "gsap"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const formRef = useRef(null)
  const successRef = useRef(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (successRef.current) {
      gsap.fromTo(successRef.current, { opacity: 0, y: 20, scale: 0.8 }, { opacity: 1, y: 0, scale: 1, duration: 0.5 })
    }
    setIsSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })
    setTimeout(() => {
      setIsSubmitted(false)
      if (successRef.current) {
        gsap.to(successRef.current, { opacity: 0, y: -20, duration: 0.5, delay: 3 })
      }
    }, 4000)
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@perfectvideoagency.com",
      href: "mailto:hello@perfectvideoagency.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "123 Medical Plaza, City, State 12345",
      href: "#",
    },
  ]

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-gradient-to-b from-background via-background to-secondary/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-64 sm:w-80 h-64 sm:h-80 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 -left-40 w-72 sm:w-96 h-72 sm:h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Let's Create Magic Together
          </h2>
          <p className="text-base sm:text-lg text-foreground/70 max-w-2xl mx-auto text-pretty">
            Ready to transform your practice's social media presence? Get in touch with our team today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon
              return (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-start gap-4 p-4 sm:p-6 rounded-xl glass border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group hover:translate-x-2"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-primary/40 group-hover:to-accent/40 transition-all duration-300 transform group-hover:scale-110">
                    <IconComponent className="w-5 sm:w-6 h-5 sm:h-6 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground text-sm sm:text-base">{info.label}</p>
                    <p className="text-foreground/70 text-xs sm:text-sm break-all">{info.value}</p>
                  </div>
                </a>
              )
            })}

            <div className="pt-6 sm:pt-8 border-t border-border/50">
              <p className="font-semibold text-foreground mb-4 flex items-center gap-2 text-sm sm:text-base">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                Follow Us
              </p>
              <div className="flex gap-3 sm:gap-4">
                {["Instagram", "LinkedIn", "Twitter"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="flex-1 sm:flex-none w-10 h-10 glass border-border/50 rounded-lg flex items-center justify-center hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:scale-110 active:scale-95 text-xs font-semibold text-primary"
                    aria-label={social}
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass border-border/50 rounded-2xl p-6 sm:p-8 hover:border-primary/30 transition-all duration-300"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    required
                    placeholder="Dr. John Doe"
                    className="w-full px-4 py-2.5 sm:py-3 bg-background/50 border border-border rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all duration-300 hover:border-primary/30 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    required
                    placeholder="doctor@practice.com"
                    className="w-full px-4 py-2.5 sm:py-3 bg-background/50 border border-border rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all duration-300 hover:border-primary/30 text-sm"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="subject" className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                  Subject
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("subject")}
                    onBlur={() => setFocusedField(null)}
                    required
                    placeholder="How can we help your practice?"
                    className="w-full px-4 py-2.5 sm:py-3 bg-background/50 border border-border rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all duration-300 hover:border-primary/30 text-sm"
                  />
                  {focusedField === "subject" && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  required
                  placeholder="Tell us about your practice and goals..."
                  rows={4}
                  className="w-full px-4 py-2.5 sm:py-3 bg-background/50 border border-border rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all duration-300 hover:border-primary/30 resize-none text-sm"
                />
              </div>

              <div className="space-y-4">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2 group transform hover:scale-105 active:scale-95 text-sm sm:text-base"
                >
                  <Send className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </button>

                {isSubmitted && (
                  <div
                    ref={successRef}
                    className="p-4 glass border border-primary/30 rounded-lg text-center animate-fade-in-up"
                  >
                    <p className="text-primary font-semibold flex items-center justify-center gap-2 text-sm sm:text-base">
                      <CheckCircle className="w-4 sm:w-5 h-4 sm:h-5" />
                      Thank you! We'll respond within 24 hours.
                    </p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
