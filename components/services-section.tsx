"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const services = [
  {
    id: "pump-erection",
    tag: "01",
    title: "Pump Erection & Alignment",
    short: "Professional pump installation & alignment",
    description:
      "Complete pump erection, precision alignment, and foundation work for all types of industrial pumps. Our skilled technicians perform accurate leveling, coupling alignment, and baseplate installation using laser alignment tools. We handle centrifugal pumps, process pumps, and high-pressure pumps from manufacturers like Xylem, KBL-Pune, and Voith.",
    highlights: [
      "Foundation preparation & grouting",
      "Precision laser alignment",
      "Coupling & impeller alignment",
      "Multi-pump system installation",
    ],
    image: "/images/work-pump-complete.jpg",
    accent: "from-blue-500/20 to-primary/10",
  },
  {
    id: "pump-commissioning",
    tag: "02",
    title: "Pump Commissioning & Testing",
    short: "Complete pump system commissioning",
    description:
      "Full pump system commissioning including pressure testing, flow calibration, vibration analysis, and performance optimization. We conduct thorough testing procedures, document all parameters, and ensure pumps meet OEM specifications. Our commissioning services include parallel pump configurations and system integration testing.",
    highlights: [
      "Pressure & flow testing",
      "Vibration analysis & balancing",
      "Performance curve verification",
      "OEM documentation & handover",
    ],
    image: "/images/work-conveyor-complete.jpg",
    accent: "from-green-500/20 to-teal-500/10",
  },
  {
    id: "grinding",
    tag: "03",
    title: "Grinding Works",
    short: "Precision surface & cylindrical grinding",
    description:
      "We perform high-precision surface grinding, cylindrical grinding, and centreless grinding on all types of industrial components. Our grinding operations achieve tight dimensional tolerances and superior Ra surface finishes essential for critical rotating machinery and pump components.",
    highlights: [
      "Surface & cylindrical grinding",
      "Centreless grinding capabilities",
      "Tight tolerance finishing (±0.005 mm)",
      "All ferrous & non-ferrous metals",
    ],
    image: "/images/grinding-work.jpg",
    accent: "from-amber-500/20 to-orange-500/10",
  },
  {
    id: "balancing",
    tag: "04",
    title: "Balancing Works",
    short: "Dynamic & static rotor balancing",
    description:
      "Dynamic and static balancing of rotating components including pump impellers, fans, flywheels, and industrial rotors. We use calibrated dynamic balancing machines to eliminate vibration, extend bearing life, and ensure smooth operation at rated speeds — critical for clients like Xylem and KBL-Pune.",
    highlights: [
      "Dynamic balancing up to G2.5 grade",
      "Pump impeller & fan balancing",
      "Industrial rotor & flywheel balancing",
      "Vibration analysis reporting",
    ],
    image: "/images/balancing-work.jpg",
    accent: "from-blue-500/20 to-primary/10",
  },
  {
    id: "turbine",
    tag: "05",
    title: "Template Fitment for Turbines",
    short: "Precision turbine component fitment",
    description:
      "Specialized template fitment and alignment works for industrial turbines and rotating power generation equipment. Our skilled engineers perform accurate dimensional checks using precision templates, ensuring correct blade fitment, clearance, and assembly as per OEM specifications.",
    highlights: [
      "Turbine blade template fitment",
      "Dimensional verification & alignment",
      "Clearance checking & adjustment",
      "OEM-spec assembly documentation",
    ],
    image: "/images/turbine-fitment.jpg",
    accent: "from-slate-500/20 to-primary/10",
  },
  {
    id: "turbine-runner",
    tag: "06",
    title: "Turbine Runner Machining & Assembly",
    short: "Complete turbine runner manufacturing & fitment",
    description:
      "Complete turbine runner manufacturing, precision machining, blade/bucket fitment, and assembly. Our facility performs high-precision CNC machining on runner shafts, blade attachment hubs, and critical geometric surfaces. We handle balancing, blade installation with exact positioning, and quality verification to ensure runners meet stringent OEM specifications for reliability and performance.",
    highlights: [
      "Precision CNC machining of runner components",
      "Blade & bucket fitment to exact tolerances",
      "Dynamic balancing post-assembly",
      "Surface inspection & quality certification",
      "Complete documentation & traceability",
    ],
    image: "/images/turbine-fitment.jpg",
    accent: "from-indigo-500/20 to-blue-500/10",
  },
  {
    id: "sandblasting",
    tag: "07",
    title: "Sand Blasting Works",
    short: "Surface preparation & cleaning",
    description:
      "Industrial sand blasting and abrasive blast cleaning for surface preparation before painting, coating, or protective treatment. We clean rust, mill scale, and old coatings from structural steel, machinery, and fabricated components to achieve Sa 2.5 or Sa 3 cleanliness standards.",
    highlights: [
      "Sa 2.5 / Sa 3 cleanliness standard",
      "Rust and mill scale removal",
      "Structural steel & machinery cleaning",
      "Pre-painting surface preparation",
    ],
    image: "/images/sandblasting.jpg",
    accent: "from-amber-500/15 to-yellow-500/10",
  },
  {
    id: "painting",
    tag: "07",
    title: "Painting Works",
    short: "Industrial coatings & protective painting",
    description:
      "Professional industrial painting and anti-corrosion coating services. We apply primers, epoxy, polyurethane, and high-build coatings on industrial structures, machinery components, and equipment. All painting is done in a controlled environment with proper DFT (dry film thickness) checks.",
    highlights: [
      "Epoxy & polyurethane coatings",
      "Anti-corrosion & weather protection",
      "DFT measurement & documentation",
      "Multi-coat systems as per spec",
    ],
    image: "/images/painting-work.jpg",
    accent: "from-green-500/15 to-teal-500/10",
  },
  {
    id: "packaging",
    tag: "08",
    title: "Packaging Works",
    short: "Export-grade industrial packaging",
    description:
      "Final stage industrial packaging of machined, fabricated, and coated components for safe transportation and storage. We provide wooden crating, foam padding, VCI wrapping, and custom packaging solutions that meet export and OEM dispatch standards, ensuring components reach clients damage-free.",
    highlights: [
      "Wooden crating & foam protection",
      "VCI film wrapping for metals",
      "Export-standard packaging",
      "Custom dimensions & labelling",
    ],
    image: "/images/packaging-work.jpg",
    accent: "from-violet-500/15 to-primary/10",
  },
]

function useReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal, .reveal-left, .reveal-right, .reveal-scale")
    if (!els) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) }
      }),
      { threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ref])
}

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  useReveal(ref)

  return (
    <section id="services" ref={ref} className="py-24 lg:py-32 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="max-w-2xl mb-16 lg:mb-20 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3 block">
            What We Do
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-[2.6rem] font-extrabold text-foreground tracking-tight text-balance leading-[1.15] mb-4">
            Complete Industrial Services
          </h2>
          <p className="text-muted-foreground text-base font-medium leading-relaxed text-pretty">
            From pump erection and commissioning to precision machining and finishing — we provide comprehensive industrial services.
            Every service is backed by skilled tradespeople, precision equipment, and rigorous quality checks.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-accent/10 border border-accent/30 text-foreground font-semibold text-sm px-4 py-2.5 rounded-lg">
            <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            All Services Available at Client&apos;s Plant or Location
          </div>
        </div>

        {/* Service cards — alternating layout on scroll */}
        <div className="space-y-6 lg:space-y-8">
          {services.map((service, i) => {
            const isEven = i % 2 === 0
            return (
              <div
                key={service.id}
                className={`group grid md:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-border/60 bg-white shadow-sm hover:shadow-lg hover:shadow-foreground/5 transition-shadow duration-500 ${isEven ? "" : "md:[&>*:first-child]:order-2"}`}
              >
                {/* Image — 2 cols */}
                <div
                  className={`md:col-span-2 relative overflow-hidden ${isEven ? "reveal-left" : "reveal-right"}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="relative h-56 md:h-full min-h-[220px]" style={{ position: "relative !important" } as any}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} mix-blend-multiply`} />
                    {/* Tag number */}
                    <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/20">
                      {service.tag}
                    </div>
                  </div>
                </div>

                {/* Content — 3 cols */}
                <div
                  className={`md:col-span-3 p-7 lg:p-10 flex flex-col justify-center gap-5 ${isEven ? "reveal-right" : "reveal-left"}`}
                  style={{ transitionDelay: `${i * 80 + 60}ms` }}
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-2">
                      {service.short}
                    </p>
                    <h3 className="text-xl lg:text-2xl font-extrabold text-foreground tracking-tight mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>

                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs font-semibold text-foreground/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="self-start flex items-center gap-2 text-primary text-sm font-bold hover:gap-3 transition-all duration-200 group/btn"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Enquire about this service
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional services strip */}
        <div className="mt-10 reveal">
          <div className="bg-primary rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-extrabold text-lg mb-1">Also Offering</h3>
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                {[
                  "On-Site Pump Erection",
                  "Commissioning & Testing",
                  "Turbine Runner Assembly",
                  "Precision Machining",
                  "Equipment Installation",
                ].map((s) => (
                  <span key={s} className="text-white/80 text-sm font-medium">
                    · {s}
                  </span>
                ))}
              </div>
            </div>
            <button
              className="flex-shrink-0 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-sm px-6 py-3 rounded-xl transition-colors"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Request Full Capabilities List
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
