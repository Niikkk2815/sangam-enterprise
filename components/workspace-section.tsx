"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

const photos = [
  {
    src: "/images/fabrication-workshop.jpg",
    alt: "Sangam Enterprise fabrication workshop",
    label: "Fabrication Workshop",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/grinding-work.jpg",
    alt: "Industrial grinding work",
    label: "Grinding Operations",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/balancing-work.jpg",
    alt: "Dynamic balancing work",
    label: "Balancing Works",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/turbine-fitment.jpg",
    alt: "Turbine template fitment",
    label: "Turbine Fitment",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/sandblasting.jpg",
    alt: "Sand blasting surface preparation",
    label: "Sand Blasting",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/painting-work.jpg",
    alt: "Industrial painting",
    label: "Painting Works",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/packaging-work.jpg",
    alt: "Industrial packaging",
    label: "Packaging Works",
    span: "col-span-1 row-span-1",
  },
]

export function WorkspaceSection() {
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
      { threshold: 0.06 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="our-work" ref={ref} className="py-24 lg:py-32 bg-foreground">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3 block">
              Our Facility
            </span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-background tracking-tight text-balance leading-[1.15]">
              Inside Sangam Enterprise
            </h2>
          </div>
          <p className="text-background/50 text-sm font-medium max-w-sm text-pretty leading-relaxed">
            A look inside our facility — where precision meets purpose, every single day.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[180px] lg:auto-rows-[200px]">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={`group relative rounded-xl overflow-hidden reveal-scale ${
                i === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
              }`}
              style={{ position: "relative !important", transitionDelay: `${Math.min(i * 80, 400)}ms` } as any}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              {/* Label */}
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-white font-bold text-[11px] uppercase tracking-widest leading-tight">
                  {photo.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
