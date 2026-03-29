"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X, ZoomIn } from "lucide-react"

const works = [
  {
    id: 1,
    title: "Turbine Template Fitment",
    client: "Power Sector Client",
    category: "Turbine Works",
    image: "/images/work-turbine-complete.jpg",
    description: "Precision template fitment and alignment work carried out at client's plant. Complete turbine rotor inspection, fitment, and clearance setting to OEM specifications.",
    tags: ["Turbine Fitment", "On-Site", "Precision"],
  },
  {
    id: 1.5,
    title: "Turbine Runner Machining & Assembly",
    client: "Power Generation OEM",
    category: "Turbine Runner",
    image: "/images/turbine-fitment.jpg",
    description: "Complete turbine runner manufacturing including precision CNC machining of shaft and hub, blade/bucket fitment to exact tolerances, dynamic balancing post-assembly, and quality verification to OEM standards.",
    tags: ["Runner Machining", "Precision", "Assembly", "Balancing"],
  },
  {
    id: 2,
    title: "Pump Erection & Alignment",
    client: "Industrial Client — Vadodara",
    category: "Pump Erection",
    image: "/images/work-pump-complete.jpg",
    description: "Large centrifugal pump erection, precision alignment, and commissioning at client's facility. Complete foundation preparation, leveling, coupling alignment, and performance testing to OEM specifications.",
    tags: ["Pump Erection", "On-Site", "Alignment"],
  },
  {
    id: 3,
    title: "Pump Commissioning & Testing",
    client: "Manufacturing Unit",
    category: "Pump Commissioning",
    image: "/images/work-conveyor-complete.jpg",
    description: "Full pump system commissioning including pressure testing, flow calibration, vibration analysis, and performance optimization. Multi-pump parallel configuration commissioned and documented.",
    tags: ["Commissioning", "Testing", "Performance"],
  },
  {
    id: 4,
    title: "Pump Overhaul & Painting",
    client: "Water Solutions Company",
    category: "Painting Works",
    image: "/images/work-pump-complete.jpg",
    description: "Complete overhaul, machining, and industrial painting of large centrifugal pump casings. Surface preparation via sand blasting followed by multi-coat industrial paint finish.",
    tags: ["Painting", "Sand Blasting", "Pump"],
  },
  {
    id: 5,
    title: "Precision Shaft Grinding",
    client: "Engineering OEM",
    category: "Grinding Works",
    image: "/images/work-grinding-complete.jpg",
    description: "Precision cylindrical grinding of large industrial shaft to tight dimensional tolerances. Surface finish and roundness verified with precision measuring instruments.",
    tags: ["Grinding", "CNC", "Precision"],
  },
  {
    id: 6,
    title: "Equipment Painting — On-Site",
    client: "Process Industry Client",
    category: "Painting Works",
    image: "/images/work-painting-complete.jpg",
    description: "On-site industrial painting service for process plant equipment. Surface preparation, primer coating, and finishing coat applied at client's location with zero production disruption.",
    tags: ["On-Site", "Painting", "Industrial"],
  },
]

const categories = ["All", "Pump Erection", "Pump Commissioning", "Grinding Works", "Turbine Runner", "Turbine Works", "Painting Works"]

export function CompletedWorksSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [activeCategories, setActiveCategories] = useState<string[]>(["All"])
  const [lightbox, setLightbox] = useState<typeof works[0] | null>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal, .reveal-scale")
    if (!els) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) }
      }),
      { threshold: 0.06 }
    )
    els.forEach((el) => {
      // Remove visible class first to reset animation
      el.classList.remove("visible")
      io.observe(el)
    })
    return () => io.disconnect()
  }, [activeCategories])

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null) }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  const handleCategoryClick = (cat: string) => {
    if (cat === "All") {
      setActiveCategories(["All"])
    } else {
      setActiveCategories(prev => {
        const filtered = prev.filter(c => c !== "All")
        if (filtered.includes(cat)) {
          const newCategories = filtered.filter(c => c !== cat)
          return newCategories.length === 0 ? ["All"] : newCategories
        } else {
          return [...filtered, cat]
        }
      })
    }
  }

  const filtered = activeCategories.includes("All") ? works : works.filter(w => activeCategories.includes(w.category))

  return (
    <section id="our-work" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3 block">
              Our Portfolio
            </span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight text-balance leading-[1.15] mb-4">
              Completed Works
            </h2>
            <p className="text-muted-foreground text-base font-medium leading-relaxed text-pretty">
              A selection of pump erection, commissioning, grinding, and on-site service projects delivered to our clients across India.
            </p>
          </div>
          {/* Stats row */}
          <div className="flex gap-8 flex-shrink-0">
            {[
              { value: "500+", label: "Projects Done" },
              { value: "15+", label: "Years Active" },
              { value: "6+", label: "Industries" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-extrabold text-primary">{value}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all duration-200 ${
                activeCategories.includes(cat)
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Works grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" key={activeCategories.join(",")}>
          {filtered.map((work, i) => (
            <div
              key={work.id}
              className="reveal-scale group bg-white border border-border/60 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-foreground/8 hover:-translate-y-1 transition-all duration-400 cursor-pointer"
              style={{ transitionDelay: `${i * 60}ms` }}
              onClick={() => setLightbox(work)}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading={i < 3 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <ZoomIn className="w-4 h-4" />
                    View Details
                  </div>
                </div>
                {/* Category badge */}
                <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md shadow-sm">
                  {work.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-extrabold text-foreground text-[15px] mb-1 leading-snug">{work.title}</h3>
                <p className="text-[11px] font-semibold text-muted-foreground mb-3">{work.client}</p>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{work.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {work.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold text-primary bg-primary/8 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center reveal">
          <p className="text-muted-foreground text-sm font-medium mb-4">
            Have a similar project requirement?
          </p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm px-7 py-3 rounded-xl transition-all shadow-sm active:scale-[0.98]"
          >
            Discuss Your Project
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 sm:h-80">
              <Image
                src={lightbox.image}
                alt={lightbox.title}
                fill
                className="object-cover"
                loading="eager"
                sizes="(max-width: 768px) 100vw, 672px"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-colors"
              >
                <X className="w-4 h-4 text-foreground" />
              </button>
              <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md">
                {lightbox.category}
              </div>
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="font-extrabold text-foreground text-xl mb-1">{lightbox.title}</h3>
              <p className="text-xs font-bold text-primary mb-4">{lightbox.client}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{lightbox.description}</p>
              <div className="flex flex-wrap gap-2">
                {lightbox.tags.map((tag) => (
                  <span key={tag} className="text-[11px] font-bold text-primary bg-primary/8 px-3 py-1 rounded-lg">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
