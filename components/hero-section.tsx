"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowRight, CheckCircle, Shield, Users, Zap, Phone } from "lucide-react"

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "50+", label: "Skilled Employees" },
  { value: "500+", label: "Projects Delivered" },
  { value: "6+", label: "Partner Companies" },
]

const bullets = [
  "Pump erection, commissioning & alignment",
  "Turbine runner machining & turbine fitment",
  "Grinding, balancing, sand blasting & painting",
  "On-time delivery, zero-compromise quality",
]

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible")
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.05 }
    )
    ref.current?.querySelectorAll<HTMLElement>(".reveal,.reveal-left,.reveal-right,.reveal-scale").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="home" ref={ref} className="relative w-full min-h-screen flex flex-col">

      {/* ── Background image + overlays ── */}
      <div className="absolute inset-0 z-0" style={{ width: "100%", height: "100%" }}>
        <Image
          src="/images/hero-fabrication.jpg"
          alt="Sangam Enterprise industrial workshop and facility"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Dark gradient overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full py-24 lg:py-32">
          <div className="max-w-2xl xl:max-w-3xl space-y-8">

            {/* Trust pills */}
            <div className="flex flex-wrap gap-2 reveal">
              {["GST Registered · 24BHXPM0065N2ZQ", "Est. 2010 · Vadodara, Gujarat", "On-Site Services Available"].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white/90 text-[11px] font-bold uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-full border border-white/20"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Headline */}
            <div className="reveal delay-100">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-extrabold text-white leading-[1.05] tracking-tight text-balance">
                Quality Industrial{" "}
                <span className="text-accent">Services</span>
                {" "}& Engineering
              </h1>
              <p className="mt-5 text-white/75 text-base lg:text-lg leading-relaxed font-medium max-w-xl text-pretty">
                Sangam Enterprise delivers end-to-end pump erection, commissioning, turbine runner machining, grinding, balancing, turbine
                fitment, sand blasting, painting, and packaging — trusted by Xylem, Voith,
                KBL-Pune and more across India.
              </p>
            </div>

            {/* Bullet checklist */}
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 reveal delay-200">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5 text-sm text-white/80 font-semibold">
                  <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 reveal delay-300">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-sm px-8 h-12 rounded-xl shadow-lg shadow-accent/30 transition-all duration-200 hover:-translate-y-0.5"
              >
                Request a Free Quote
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="tel:+919974880864"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold text-sm px-8 h-12 rounded-xl border border-white/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                +91 99748 80864
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 pt-4 reveal delay-400 border-t border-white/15">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-bold text-white/60 uppercase tracking-widest mt-1.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Floating info cards bottom-right (desktop) ── */}
      <div className="absolute z-10 bottom-10 right-6 lg:right-12 hidden lg:flex flex-col gap-3">
        <div className="bg-white rounded-xl px-5 py-3.5 shadow-xl flex items-center gap-3 reveal-right delay-500">
          <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-green-600" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-foreground">GST Verified</div>
            <div className="text-[10px] text-muted-foreground font-medium">24BHXPM0065N2ZQ</div>
          </div>
        </div>
        <div className="bg-white rounded-xl px-5 py-3.5 shadow-xl flex items-center gap-3 reveal-right delay-600">
          <div className="w-9 h-9 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0">
            <Users className="w-4 h-4 text-primary" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-foreground">50+ Employees</div>
            <div className="text-[10px] text-muted-foreground font-medium">Skilled workforce</div>
          </div>
        </div>
        <div className="bg-primary rounded-xl px-5 py-3.5 shadow-xl flex items-center gap-3 reveal-right delay-600">
          <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-white">Since 2010</div>
            <div className="text-[10px] text-white/65 font-medium">15 Years of Excellence</div>
          </div>
        </div>
      </div>

      {/* ── Scroll cue ── */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="flex flex-col items-center gap-2 opacity-50 reveal delay-600">
          <span className="text-white text-[10px] font-bold uppercase tracking-[0.15em]">Scroll</span>
          <div className="w-px h-8 bg-white/50 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
