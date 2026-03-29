"use client"

import { useEffect, useRef } from "react"
import {
  Clock,
  Award,
  Wrench,
  Shield,
  Headphones,
  TrendingUp,
} from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "15+ Years of Proven Experience",
    description:
      "Since 2010, we have built an impeccable track record across pump erection, commissioning, turbine runner machining, grinding, balancing, turbine fitment, sand blasting, painting, and packaging — serving demanding industrial clients who cannot afford errors.",
  },
  {
    icon: Wrench,
    title: "Modern, In-House Machinery",
    description:
      "We operate dedicated grinding machines, dynamic balancing equipment, blast chambers, paint booths, and CNC machining centres under one roof — cutting lead times and maintaining full process control.",
  },
  {
    icon: Shield,
    title: "Quality at Every Stage",
    description:
      "Dimensional checks, surface finish measurements, DFT verification, and balancing grade certification are standard on every job — never optional add-ons. We document and hand over records with each delivery.",
  },
  {
    icon: Award,
    title: "Verified & Compliant Business",
    description:
      "GST-registered proprietorship (GSTIN: 24BHXPM0065N2ZQ) with transparent, documented transactions. Our compliance gives procurement teams at large corporates the confidence to onboard us with ease.",
  },
  {
    icon: TrendingUp,
    title: "Competitive, Honest Pricing",
    description:
      "Our consistent volume and efficient processes allow us to offer competitive rates without compromising on quality. We provide detailed, itemized quotations so clients know exactly what they pay for.",
  },
  {
    icon: Headphones,
    title: "Responsive, Dedicated Team",
    description:
      "A workforce of 50+ committed professionals means your project is never deprioritized. Engineers are reachable for technical queries, and our project managers proactively update you on progress.",
  },
]

const highlights = [
  { value: "500+", label: "Projects Delivered" },
  { value: "50+", label: "Skilled Employees" },
  { value: "6+", label: "Corporate Partners" },
  { value: "8+", label: "Years of Excellence" },
]

export function WhyUsSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal, .reveal-scale")
    if (!els) return
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible")
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="why-us" ref={ref} className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-end mb-16 lg:mb-20">
          <div className="reveal">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3 block">
              Why Sangam Enterprise
            </span>
            <h2 className="text-3xl lg:text-4xl xl:text-[2.6rem] font-extrabold text-foreground tracking-tight text-balance leading-[1.15]">
              The Advantages That Keep Clients Coming Back
            </h2>
          </div>
          <p className="text-base text-muted-foreground font-medium leading-relaxed text-pretty reveal delay-100">
            Industrial clients choose Sangam Enterprise not just for our capabilities, but for the
            consistency, transparency, and professionalism that underpin every engagement — from
            the initial quote to the final packaged delivery.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="reveal-scale group p-7 rounded-xl border border-border/60 bg-white hover:border-primary/25 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              style={{ transitionDelay: `${Math.min(i * 80, 400)}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors duration-300 mt-0.5">
                  <r.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-extrabold text-foreground text-sm mb-2 leading-snug">
                    {r.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                    {r.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats band */}
        <div className="reveal">
          <div className="bg-primary rounded-2xl overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10 divide-y lg:divide-y-0">
              {highlights.map((h) => (
                <div key={h.label} className="py-10 px-8 text-center">
                  <div className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-1">
                    {h.value}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-white/60">
                    {h.label}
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
