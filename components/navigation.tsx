"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import gsap from "gsap"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef(null)

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ]

  useEffect(() => {
    const links = navRef.current?.querySelectorAll("a[data-nav-link]")
    links?.forEach((link) => {
      link.addEventListener("mouseenter", () => {
        gsap.to(link.querySelector("span"), {
          duration: 0.3,
          scaleX: 1,
          transformOrigin: "left",
        })
      })
      link.addEventListener("mouseleave", () => {
        gsap.to(link.querySelector("span"), {
          duration: 0.3,
          scaleX: 0,
          transformOrigin: "left",
        })
      })
    })
  }, [])

  return (
    <nav ref={navRef} className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center group-hover:shadow-xl group-hover:shadow-primary/50 transition-all duration-300 transform group-hover:scale-110 group-hover:-rotate-6">
              <span className="text-primary-foreground font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent hidden sm:inline group-hover:animate-pulse">
              Perfect Video
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-nav-link
                className="text-foreground/70 hover:text-primary transition-colors duration-300 font-medium text-sm px-4 py-2 relative group"
              >
                {item.label}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2 rounded-lg font-medium hover:shadow-xl hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105 active:scale-95">
              Get Started
            </button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border/50 animate-fade-in-down">
            <div className="flex flex-col gap-3 pt-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-foreground/70 hover:text-primary transition-all font-medium px-2 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all w-full">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
