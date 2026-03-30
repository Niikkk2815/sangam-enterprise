"use client"

// Footer component with pump erection and commissioning services
import Link from "next/link"
import { Phone, Mail, MapPin, ArrowUp, ExternalLink } from "lucide-react"

const services = [
  "Pump Erection & Commissioning",
  "Turbine Runner Machining & Assembly",
  "Template Fitment for Turbines",
  "Grinding Works",
  "Balancing Works",
  "Sand Blasting Works",
  "Painting Works",
  "Packaging Works",
  "Machining Work",
]

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Why Choose Us", href: "#why-us" },
  { name: "Partner Companies", href: "#partners" },
  { name: "Contact Us", href: "#contact" },
]

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="bg-foreground text-background">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1 space-y-5">
            <div className="flex items-center gap-2.5">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                <path d="M20 2L35.588 11V29L20 38L4.412 29V11L20 2Z" fill="white" fillOpacity="0.12"/>
                <path d="M20 2L35.588 11L20 11L4.412 11L20 2Z" fill="#d97706" opacity="0.9"/>
                <text x="10" y="25.5" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="13" fill="white" letterSpacing="-0.5">SE</text>
              </svg>
              <div>
                <div className="font-extrabold text-[15px] text-background tracking-tight leading-none">
                  Sangam<span className="text-[#d97706]"> Enterprise</span>
                </div>
                <div className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-background/50 leading-tight mt-0.5">
                  Pump Erection & Commissioning
                </div>
              </div>
            </div>
            <p className="text-background/60 text-xs font-medium leading-relaxed">
              Established in 2010, GST-registered pump erection and commissioning services provider specializing in grinding, balancing, turbine fitment, sand blasting, painting & packaging. Services available at client&apos;s plant. Based in Vadodara, Gujarat.
            </p>
            <div className="space-y-2.5">
              <a
                href="tel:+919974880864"
                className="flex items-center gap-2.5 text-xs text-background/60 hover:text-accent transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                +91 99748 80864
              </a>
              <a
                href="mailto:info@sangamenterprise.in"
                className="flex items-center gap-2.5 text-xs text-background/60 hover:text-accent transition-colors font-medium"
              >
                <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                info@sangamenterprise.in
              </a>
              <div className="flex items-start gap-2.5 text-xs text-background/60 font-medium">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <div>
                  <div>Shop No. 1-2, Jalaram Complex,</div>
                  <div>Bahuchraji Road, Karelibaug,</div>
                  <div>Vadodara – 390018, Gujarat</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-background/60 font-medium">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 opacity-60" />
                <div>
                  <span className="text-background/40 text-[10px] uppercase tracking-wide font-bold block mb-0.5">Workshop</span>
                  <div>888/2, G.I.D.C., Near Bhumi Char Rasta,</div>
                  <div>Makarpura, Vadodara, Gujarat</div>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-background font-extrabold text-xs uppercase tracking-widest mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                    className="text-background/60 hover:text-accent text-xs font-medium transition-colors text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-background font-extrabold text-xs uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <button
                    onClick={() => {
                      const id = l.href.replace("#", "")
                      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="text-background/60 hover:text-accent text-xs font-medium transition-colors text-left"
                  >
                    {l.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business info */}
          <div>
            <h3 className="text-background font-extrabold text-xs uppercase tracking-widest mb-5">
              Business Details
            </h3>
            <div className="space-y-3">
              {[
                ["Established", "2010"],
                ["GST Registered", "September 2017"],
                ["GST Number", "24BHXPM0065N2ZQ"],
                ["Type", "Proprietorship"],
                ["Employees", "50+"],
              ].map(([label, value]) => (
                <div key={label} className="space-y-0.5">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-background/40">
                    {label}
                  </div>
                  <div className="text-xs font-semibold text-background/70">{value}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-background/10">
              <h3 className="text-background font-extrabold text-xs uppercase tracking-widest mb-3">
                Partner Companies
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {['Xylem', 'Jyoti Ltd', 'Wellbore Engineering Co.', 'KBL-Pune', 'Willopower', 'Voith', '+ More'].map((p) => (
                  <span
                    key={p}
                    className={`text-[10px] font-semibold px-2 py-1 rounded ${p === "+ More" ? "text-accent bg-accent/20" : "text-background/50 bg-background/8"}`}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Policies Section */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h3 className="text-background font-extrabold text-xs uppercase tracking-widest mb-5 text-center">
            Company Policies
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Quality Assurance",
                desc: "We maintain strict quality control at every stage of production with documented inspection protocols."
              },
              {
                title: "On-Time Delivery",
                desc: "Committed to meeting delivery schedules. Any delays are communicated proactively with revised timelines."
              },
              {
                title: "Safety Standards",
                desc: "All operations comply with industrial safety norms. PPE mandatory for all personnel on shop floor."
              },
              {
                title: "Client Confidentiality",
                desc: "All project specifications, drawings, and technical data are treated as strictly confidential."
              },
            ].map((policy) => (
              <div key={policy.title} className="bg-background/5 rounded-lg p-4">
                <h4 className="text-background font-bold text-xs mb-2">{policy.title}</h4>
                <p className="text-background/50 text-[11px] leading-relaxed">{policy.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-background/40 text-[11px] font-medium text-center sm:text-left">
            <span suppressHydrationWarning>© {new Date().getFullYear()} Sangam Enterprise. All rights reserved.</span>
            <span className="mx-2">·</span>
            <span>Established 2010 | GST Reg. 2017</span>
            <span className="mx-2">·</span>
            <a
              href="https://www.indiamart.com/sangamenterprise-49490383/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors inline-flex items-center gap-1"
            >
              IndiaMART Profile
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg bg-background/10 hover:bg-accent flex items-center justify-center transition-colors flex-shrink-0"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 text-background" />
          </button>
        </div>
      </div>
    </footer>
  )
}
