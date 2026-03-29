"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal")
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
    <section ref={ref} className="py-20 lg:py-24 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-2xl px-8 py-14 lg:px-16 lg:py-16 relative overflow-hidden">

          {/* Subtle dot grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl reveal">
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/60 mb-4 block">
                Start Your Project
              </span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.15] text-balance mb-4">
                Ready to Discuss Your Industrial Service Requirements?
              </h2>
              <p className="text-white/70 text-base font-medium leading-relaxed text-pretty">
                Whether it is pump erection, commissioning, turbine runner machining, grinding, balancing, turbine fitment, or a complete
                turnkey industrial service job — our team will review your requirements,
                advise on the best process, and deliver a detailed quotation within 24 hours.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0 reveal delay-200">
              <button
                className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-sm px-8 py-4 rounded-xl transition-colors shadow-lg shadow-black/10 whitespace-nowrap"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Request a Free Quote
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="tel:+919974880864"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-8 py-4 rounded-xl border border-white/20 transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
