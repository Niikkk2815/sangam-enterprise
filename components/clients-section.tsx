"use client"

import { useEffect, useRef } from "react"

const partners = [
  { name: "Xylem Water Solutions", abbr: "XWS", sector: "Water & Fluid Management" },
  { name: "Jyoti Ltd", abbr: "JL", sector: "Electrical Rotating Machines" },
  { name: "Wellbore Engineering Co.", abbr: "WB", sector: "Oil & Gas Equipment" },
  { name: "KBL-Pune", abbr: "KBL", sector: "Kirloskar Brothers — Pumps" },
  { name: "Willopower", abbr: "WP", sector: "Power & Engineering" },
  { name: "Voith", abbr: "VT", sector: "Drives & Turbine Systems" },
  { name: "+ More", abbr: "+", sector: "And Many More Clients" },
]

const trustItems = [
  { value: "15+", label: "Years Since 2010" },
  { value: "50+", label: "Skilled Employees" },
  { value: "On-Site", label: "Services Available" },
  { value: "GST 2017", label: "Registered" },
]

export function ClientsSection() {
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
      { threshold: 0.1 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="partners" ref={ref} className="py-20 lg:py-24 bg-background border-y border-border/50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3 block">
            Trusted By
          </span>
          <h2 className="text-2xl lg:text-3xl font-extrabold text-foreground tracking-tight">
            Our Partner Companies
          </h2>
          <p className="mt-3 text-muted-foreground text-sm font-medium max-w-xl mx-auto text-pretty">
            We have earned the trust of leading names in pumps, power generation, water solutions,
            and heavy engineering across India.
          </p>
        </div>

        {/* Partner logo cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {partners.map((p, i) => (
            <div
              key={p.name}
              className="reveal-scale group flex flex-col items-center text-center p-5 rounded-xl border border-border/60 bg-white hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300"
              style={{ transitionDelay: `${Math.min(i * 80, 400)}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/8 flex items-center justify-center mb-3 group-hover:bg-primary/15 transition-colors duration-300">
                <span className="text-primary font-extrabold text-[11px] tracking-wider leading-tight text-center">
                  {p.abbr}
                </span>
              </div>
              <div className="font-bold text-foreground text-[11px] leading-tight mb-1 tracking-tight">
                {p.name}
              </div>
              <div className="text-muted-foreground text-[10px] font-medium leading-tight">
                {p.sector}
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="reveal delay-300">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-0 border border-border/50 rounded-xl bg-secondary/30 overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-border/50">
            {trustItems.map((item) => (
              <div key={item.label} className="flex-1 text-center py-5 px-6">
                <div className="text-xl font-extrabold text-primary tracking-tight">{item.value}</div>
                <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
