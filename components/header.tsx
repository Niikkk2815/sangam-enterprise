"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { Menu, X, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Our Work", href: "#our-work" },
  { name: "Partners", href: "#partners" },
  { name: "Contact", href: "#contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  const handleNavClick = useCallback((href: string) => {
    setIsOpen(false)
    const id = href.replace("#", "")
    setActiveSection(id)
    setTimeout(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }, [])

  return (
    <>
      {/* Top contact strip */}
      <div className="hidden lg:block bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-8 text-xs font-medium tracking-wide">
            <a
              href="tel:+919974880864"
              className="flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
            >
              <Phone className="h-3.5 w-3.5" />
              +91 99748 80864
            </a>
            <a
              href="mailto:info@sangamenterprise.in"
              className="flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
            >
              <Mail className="h-3.5 w-3.5" />
              info@sangamenterprise.in
            </a>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium opacity-80">
            <MapPin className="h-3.5 w-3.5" />
            Karelibaug, Vadodara, Gujarat — GST: 24BHXPM0065N2ZQ
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/97 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.08),0_4px_24px_-4px_rgba(0,0,0,0.10)]"
            : "bg-white border-b border-border/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex h-[68px] items-center justify-between gap-8">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 flex-shrink-0 group"
              onClick={() => handleNavClick("#home")}
            >
              {/* Inline SVG logo mark */}
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                {/* Hexagon background */}
                <path d="M20 2L35.588 11V29L20 38L4.412 29V11L20 2Z" fill="#1a2e5e"/>
                {/* Amber top accent bar */}
                <path d="M20 2L35.588 11L20 11L4.412 11L20 2Z" fill="#d97706" opacity="0.9"/>
                {/* "S" letter */}
                <text x="10" y="25.5" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="13" fill="white" letterSpacing="-0.5">SE</text>
              </svg>
              <div>
                <div className="font-extrabold text-[15px] text-foreground tracking-tight leading-none">
                  Sangam<span className="text-[#d97706]"> Enterprise</span>
                </div>
                <div className="text-[9.5px] font-bold tracking-[0.18em] text-muted-foreground uppercase leading-tight mt-0.5">
                  Pump Erection & Commissioning · Est. 2010
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`px-3.5 py-2 text-[13.5px] font-semibold rounded-md transition-all duration-150 ${
                    activeSection === item.href.replace("#", "")
                      ? "text-primary bg-primary/8"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="https://www.indiamart.com/sangamenterprise-49490383/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="text-[13px] font-semibold border-border/70 h-9 px-4">
                  IndiaMART
                </Button>
              </a>
              <Button
                size="sm"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-[13px] h-9 px-5 shadow-sm"
                onClick={() => handleNavClick("#contact")}
              >
                Get a Quote
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-foreground hover:bg-muted transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-full w-[300px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-5 border-b border-border">
            <span className="font-bold text-foreground text-sm">Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-muted transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <nav className="flex flex-col p-4 gap-1 flex-1">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="text-left px-4 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                {item.name}
              </button>
            ))}
          </nav>
          <div className="p-5 border-t border-border space-y-3">
            <Button
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              onClick={() => handleNavClick("#contact")}
            >
              Get a Free Quote
            </Button>
            <div className="space-y-2 pt-2">
              <a href="tel:+919974880864" className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <Phone className="h-3.5 w-3.5 text-primary" />
                +91 99748 80864
              </a>
              <a href="mailto:info@sangamenterprise.in" className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <Mail className="h-3.5 w-3.5 text-primary" />
                info@sangamenterprise.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
