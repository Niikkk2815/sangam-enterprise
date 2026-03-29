"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, Mail, MapPin, Clock, Send, ChevronDown, Building2, Factory } from "lucide-react"

const services = [
  "Grinding Works",
  "Balancing Works",
  "Template Fitment for Turbines",
  "Sand Blasting Works",
  "Painting Works",
  "Packaging Works",
  "Building Fabrication",
  "Conveyor Fabrication",
  "Machining Work",
  "Industrial Fabrication",
  "Other / Not Listed",
]

type MapTab = "office" | "workshop"

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", service: "", message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [activeMap, setActiveMap] = useState<MapTab>("office")

  useEffect(() => {
    const els = ref.current?.querySelectorAll<HTMLElement>(".reveal, .reveal-left, .reveal-right, .reveal-scale")
    if (!els) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) }
      }),
      { threshold: 0.06 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (response.ok) {
        setSubmitted(true)
        setForm({ name: "", email: "", phone: "", company: "", service: "", message: "" })
        // Auto-reset after 5 seconds
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        const data = await response.json()
        setError(data.error || 'Failed to send inquiry. Please try again.')
      }
    } catch (err) {
      console.error('Error submitting form:', err)
      setError('Error submitting inquiry. Please contact us directly at +91 99748 80864')
    } finally {
      setLoading(false)
    }
  }

  const maps: Record<MapTab, { label: string; icon: React.ElementType; address: string[]; embed: string; directions: string }> = {
    office: {
      label: "Office / Shop",
      icon: Building2,
      address: [
        "Shop No. 1-2, Jalaram Complex,",
        "Bahuchraji Road, Karelibaug,",
        "Vadodara – 390018, Gujarat",
      ],
      embed: "https://maps.google.com/maps?q=Jalaram+Complex+Bahuchraji+Road+Karelibaug+Vadodara+390018&output=embed&z=15",
      directions: "https://maps.google.com/?q=Jalaram+Complex,+Bahuchraji+Road,+Karelibaug,+Vadodara,+390018",
    },
    workshop: {
      label: "Workshop (GIDC)",
      icon: Factory,
      address: [
        "888/2, G.I.D.C., Near Bhumi Char Rasta,",
        "Makarpura,",
        "Vadodara, Gujarat",
      ],
      embed: "https://maps.google.com/maps?q=GIDC+Makarpura+Vadodara+Gujarat&output=embed&z=15",
      directions: "https://maps.google.com/?q=GIDC+Makarpura,+Vadodara,+Gujarat",
    },
  }

  const activeLocation = maps[activeMap]

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-32 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="max-w-2xl mb-14 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight text-balance leading-[1.15] mb-4">
            Let&apos;s Discuss Your Project
          </h2>
          <p className="text-muted-foreground text-base font-medium leading-relaxed text-pretty">
            Share your requirements and we will respond with a detailed quotation within 24 hours.
            No obligation — just expert advice and honest pricing.
          </p>
        </div>

        {/* Top row — Quick contact cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 reveal">
          {/* Phone */}
          <a
            href="tel:+919974880864"
            className="group bg-white border border-border/60 rounded-xl p-5 flex items-start gap-4 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <Phone className="w-[18px] h-[18px] text-primary group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Call Us</div>
              <div className="text-sm font-bold text-foreground leading-snug">+91 99748 80864</div>
              <div className="text-[11px] font-semibold text-primary mt-1.5">Call Now →</div>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:info@sangamenterprise.in"
            className="group bg-white border border-border/60 rounded-xl p-5 flex items-start gap-4 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <Mail className="w-[18px] h-[18px] text-primary group-hover:text-primary-foreground transition-colors duration-300" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Email Us</div>
              <div className="text-sm font-bold text-foreground leading-snug">info@sangamenterprise.in</div>
              <div className="text-[11px] font-semibold text-primary mt-1.5">Send Email →</div>
            </div>
          </a>

          {/* Contact person */}
          <div className="bg-white border border-border/60 rounded-xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-[18px] h-[18px] text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Contact Person</div>
              <div className="text-sm font-bold text-foreground leading-snug">Ramesh P. Mali</div>
              <div className="text-[11px] text-muted-foreground font-medium mt-0.5">Managing Director</div>
            </div>
          </div>

          {/* Working hours */}
          <div className="bg-white border border-border/60 rounded-xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Clock className="w-[18px] h-[18px] text-primary" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Working Hours</div>
              <div className="text-sm font-bold text-foreground leading-snug">Mon – Sat</div>
              <div className="text-[11px] text-muted-foreground font-medium mt-0.5">9:00 AM – 7:00 PM</div>
            </div>
          </div>
        </div>

        {/* Main row — Form + Info */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10 mb-10">

          {/* ── Inquiry Form ── */}
          <div className="lg:col-span-3 reveal-left">
            <div className="bg-white border border-border/60 rounded-2xl p-7 lg:p-10 shadow-sm">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 border border-green-100 flex items-center justify-center mb-5">
                    <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-extrabold text-foreground mb-2">Inquiry Received!</h3>
                  <p className="text-muted-foreground text-sm font-medium max-w-sm leading-relaxed">
                    Thank you for reaching out to Sangam Enterprise. Our team will review
                    your requirements and contact you within 24 hours.
                  </p>
                  <button
                    className="mt-6 text-sm font-bold text-primary hover:text-primary/70 underline underline-offset-4"
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", company: "", service: "", message: "" }) }}
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="pb-3 border-b border-border/60 mb-6">
                    <h3 className="font-extrabold text-foreground text-[17px]">Send an Inquiry</h3>
                    <p className="text-muted-foreground text-xs font-medium mt-1">
                      Fields marked * are required. We respond within 24 hours.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-foreground uppercase tracking-wide">Full Name *</label>
                      <input
                        type="text" required placeholder="Your full name"
                        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg border border-border/70 bg-background text-sm font-medium text-foreground placeholder:text-muted-foreground/55 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 transition"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-foreground uppercase tracking-wide">Email Address *</label>
                      <input
                        type="email" required placeholder="your@email.com"
                        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg border border-border/70 bg-background text-sm font-medium text-foreground placeholder:text-muted-foreground/55 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 transition"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-foreground uppercase tracking-wide">Phone Number *</label>
                      <input
                        type="tel" required placeholder="+91 XXXXX XXXXX"
                        value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg border border-border/70 bg-background text-sm font-medium text-foreground placeholder:text-muted-foreground/55 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 transition"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-foreground uppercase tracking-wide">Company Name</label>
                      <input
                        type="text" placeholder="Your company"
                        value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full h-11 px-4 rounded-lg border border-border/70 bg-background text-sm font-medium text-foreground placeholder:text-muted-foreground/55 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 transition"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-foreground uppercase tracking-wide">Service Required *</label>
                    <div className="relative">
                      <select
                        required value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full h-11 px-4 pr-10 rounded-lg border border-border/70 bg-background text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 appearance-none transition"
                      >
                        <option value="">Select a service...</option>
                        {services.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-foreground uppercase tracking-wide">Project Details *</label>
                    <textarea
                      required rows={5}
                      placeholder="Describe your requirements — material, dimensions, quantities, tolerances, timeline, drawing references..."
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border/70 bg-background text-sm font-medium text-foreground placeholder:text-muted-foreground/55 focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary/50 resize-none transition"
                    />
                  </div>

                  {error && (
                    <div className="bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-3 text-sm text-destructive font-medium">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    suppressHydrationWarning
                    className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-primary-foreground font-bold text-sm h-12 rounded-xl transition-all shadow-sm"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Inquiry
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] text-muted-foreground font-medium">
                    Your information is kept private and never shared with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* ── Right column: address + business details ── */}
          <div className="lg:col-span-2 flex flex-col gap-4 reveal-right delay-100">

            {/* Office address */}
            <div className="bg-white border border-border/60 rounded-xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Building2 className="w-[18px] h-[18px] text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Office / Shop Address</div>
                <div className="text-sm font-bold text-foreground leading-snug mb-0.5">Sangam Enterprise</div>
                <div className="text-xs font-medium text-muted-foreground leading-relaxed">
                  Shop No. 1-2, Jalaram Complex,<br />
                  Bahuchraji Road, Karelibaug,<br />
                  Vadodara – 390018, Gujarat
                </div>
                <a
                  href="https://maps.google.com/?q=Jalaram+Complex,+Bahuchraji+Road,+Karelibaug,+Vadodara,+390018"
                  target="_blank" rel="noopener noreferrer"
                  className="text-[11px] font-bold text-primary mt-2 inline-block hover:text-primary/70 transition-colors"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Workshop address */}
            <div className="bg-white border border-border/60 rounded-xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Factory className="w-[18px] h-[18px] text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Workshop Address</div>
                <div className="text-xs font-medium text-muted-foreground leading-relaxed">
                  888/2, G.I.D.C.,<br />
                  Near Bhumi Char Rasta, Makarpura,<br />
                  Vadodara, Gujarat
                </div>
                <a
                  href="https://maps.google.com/?q=GIDC+Makarpura,+Vadodara,+Gujarat"
                  target="_blank" rel="noopener noreferrer"
                  className="text-[11px] font-bold text-accent mt-2 inline-block hover:text-accent/70 transition-colors"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* IndiaMART */}
            <a
              href="https://www.indiamart.com/sangamenterprise-49490383/"
              target="_blank" rel="noopener noreferrer"
              className="bg-[#f26522] hover:bg-[#e05510] active:scale-[0.98] text-white rounded-xl p-5 flex items-center justify-between gap-4 transition-all group"
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/70 mb-1">Also Find Us On</div>
                <div className="font-extrabold text-white text-sm">IndiaMART</div>
                <div className="text-white/70 text-xs font-medium mt-0.5">View full product &amp; service listing</div>
              </div>
              <svg className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            {/* GST / business details */}
            <div className="bg-primary/6 border border-primary/20 rounded-xl p-5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-primary/60 mb-3">Business Details</div>
              <div className="space-y-2">
                {[
                  ["GST Number", "24BHXPM0065N2ZQ"],
                  ["Registration", "27 September 2017"],
                  ["Nature", "Manufacturer / Service Provider"],
                  ["Legal Status", "Proprietorship Firm"],
                  ["Employees", "50+"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 text-xs">
                    <span className="text-muted-foreground font-semibold flex-shrink-0">{label}</span>
                    <span className="text-foreground font-bold text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Maps row ── */}
        <div className="reveal">
          <div className="bg-white border border-border/60 rounded-2xl overflow-hidden shadow-sm">
            {/* Tab switcher */}
            <div className="flex border-b border-border/60">
              {(["office", "workshop"] as MapTab[]).map((tab) => {
                const loc = maps[tab]
                const Icon = loc.icon
                const isActive = activeMap === tab
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveMap(tab)}
                    className={`flex-1 flex items-center justify-center gap-2.5 px-5 py-4 text-sm font-bold transition-colors border-b-2 ${
                      isActive
                        ? "text-primary border-primary bg-primary/4"
                        : "text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{loc.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Address bar */}
            <div className="flex items-center justify-between gap-4 px-6 py-3.5 bg-secondary/50 border-b border-border/40">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-xs font-semibold text-foreground leading-relaxed">
                  {activeLocation.address.join(" ")}
                </div>
              </div>
              <a
                href={activeLocation.directions}
                target="_blank" rel="noopener noreferrer"
                className="flex-shrink-0 text-[11px] font-bold text-primary hover:text-primary/70 transition-colors whitespace-nowrap"
              >
                Open in Maps →
              </a>
            </div>

            {/* Map iframe */}
            <div className="relative w-full h-72 lg:h-96">
              {(["office", "workshop"] as MapTab[]).map((tab) => (
                <iframe
                  key={tab}
                  src={maps[tab].embed}
                  title={`${maps[tab].label} Location`}
                  className={`absolute inset-0 w-full h-full border-0 transition-opacity duration-300 ${
                    activeMap === tab ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
