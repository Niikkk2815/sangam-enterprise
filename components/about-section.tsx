"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { CheckCircle, Award, Users, Factory, TrendingUp, MapPin } from "lucide-react"

const facts = [
  {
    icon: Factory,
    label: "Nature of Business",
    value: "Manufacturer & Service Provider",
  },
  {
    icon: Users,
    label: "Workforce",
    value: "50+ Skilled Employees",
  },
  {
    icon: Award,
    label: "Established",
    value: "2010 (GST Reg. 2017)",
  },
  {
    icon: TrendingUp,
    label: "Service Mode",
    value: "In-House & On-Site at Client Location",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Karelibaug & Makarpura, Vadodara",
  },
  {
    icon: CheckCircle,
    label: "GST Number",
    value: "24BHXPM0065N2ZQ",
  },
]

const strengths = [
  "In-house precision grinding and balancing machinery",
  "Experienced team of engineers, welders, and machinists",
  "Comprehensive quality inspection at every stage",
  "Strong track record with tier-1 industrial clients",
  "Flexible production runs — small batches to large orders",
  "On-time delivery with zero-compromise on specifications",
]

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)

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
  }, [])

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top two-col layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 lg:mb-24">

          {/* Image col */}
          <div className="relative reveal-left">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl shadow-foreground/10 border border-border/40" style={{ position: "relative !important" } as any}>
              <Image
                src="/images/fabrication-workshop.jpg"
                alt="Sangam Enterprise industrial workshop facility"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-transparent" />
            </div>

            {/* Floating stat cards */}
            <div className="absolute -right-4 lg:-right-10 top-6 bg-white border border-border/60 rounded-xl px-5 py-4 shadow-lg reveal delay-300">
              <div className="text-3xl font-extrabold text-primary tracking-tight">15+</div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mt-0.5">
                Years Experience
              </div>
            </div>

            <div className="absolute -left-4 lg:-left-10 bottom-8 bg-accent border-0 rounded-xl px-5 py-4 shadow-lg reveal-left delay-400">
              <div className="text-3xl font-extrabold text-accent-foreground tracking-tight">500+</div>
              <div className="text-xs font-semibold text-accent-foreground/70 uppercase tracking-wide mt-0.5">
                Projects Done
              </div>
            </div>
          </div>

          {/* Text col */}
          <div className="space-y-7 reveal-right delay-100">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3 block">
                Who We Are
              </span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight text-balance leading-[1.15] mb-5">
                Gujarat&apos;s Trusted Industrial Services Partner Since 2010
              </h2>
              <p className="text-muted-foreground leading-relaxed font-medium text-base mb-4 text-pretty">
                Sangam Enterprise is a Vadodara-based proprietorship firm established in 2010, specializing in industrial
                services including pump erection & commissioning, turbine runner machining, precision machining, grinding, dynamic balancing, turbine fitment, sand
                blasting, painting, and packaging services. We operate from a well-equipped facility
                in Karelibaug and workshop at Makarpura GIDC, Vadodara, serving clients across the pumps, power generation, and heavy
                engineering industries.
              </p>
              <p className="text-muted-foreground leading-relaxed font-medium text-base mb-4 text-pretty">
                Our workforce of 50+ skilled employees — engineers, machinists, welders, and quality
                inspectors — bring decades of combined expertise to every project. We are GST-registered
                since September 2017, ensuring full compliance and transparency in all business dealings.
              </p>
              <p className="text-muted-foreground leading-relaxed font-medium text-base text-pretty bg-accent/10 border border-accent/30 rounded-lg px-4 py-3">
                <strong className="text-foreground">On-Site Services:</strong> We provide all our services at client&apos;s plant or location across Gujarat and India, ensuring minimal downtime and maximum convenience for your operations.
              </p>
            </div>

            {/* Strengths */}
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {strengths.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-foreground/80 font-semibold">
                  <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Company facts grid */}
        <div className="reveal">
          <div className="border border-border/60 rounded-2xl overflow-hidden">
            <div className="px-7 py-5 border-b border-border/60 bg-secondary/50">
              <h3 className="font-extrabold text-foreground text-sm uppercase tracking-widest">
                Company at a Glance
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3">
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={`flex items-start gap-4 p-6 border-border/40 ${
                    i % 3 !== 2 ? "lg:border-r" : ""
                  } ${
                    i % 2 !== 1 ? "sm:border-r lg:border-r-0" : ""
                  } ${i < 3 ? "border-b" : ""}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <fact.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      {fact.label}
                    </div>
                    <div className="font-bold text-foreground text-sm leading-snug">
                      {fact.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission / Vision / Values */}
        <div className="mt-10 grid md:grid-cols-3 gap-5 reveal delay-100">
          {[
            {
              title: "Our Mission",
              body: "To deliver precision-engineered services, machining, and finishing solutions that enable our clients to operate reliable, high-performance industrial equipment — on time, every time.",
            },
            {
              title: "Our Vision",
              body: "To be the most trusted industrial services partner in western India, recognized by leading manufacturers for our technical competence, workforce quality, and commitment to zero-defect delivery.",
            },
            {
              title: "Our Values",
              body: "Integrity in every estimate. Quality in every weld, grind, and fit. Accountability for every deadline. Safety for every employee. These are the principles that define Sangam Enterprise.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-border/60 bg-secondary/30 p-7"
            >
              <div className="w-8 h-0.5 bg-accent mb-4 rounded-full" />
              <h3 className="font-extrabold text-foreground text-base mb-3">{card.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
