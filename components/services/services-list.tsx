"use client"

import { useEffect, useRef, useState } from "react"
import { Plane, FileText, Zap, Users, Shield } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Courier Import Clearance at Heathrow",
    description:
      "We check your manifest and air waybill details, then submit UK import declarations on your behalf for courier shipments arriving at London Heathrow. If a consignment needs further documents, we let you know which shipment is affected and what to provide.",
    features: ["Independent UK customs broker", "Pre-arrival document checks", "Low- and high-value courier imports"],
  },
  {
    icon: FileText,
    title: "CDS Customs Declaration UK",
    description:
      "Preparation and submission of CDS customs declarations to HMRC with full compliance. Our team has in-depth knowledge of UK customs regulations and import duty structures for courier shipments.",
    features: ["HMRC compliant", "Courier documentation", "Full compliance"],
  },
  {
    icon: Zap,
    title: "HS Code Classification & Duty Optimisation",
    description:
      "Expert HS code classification for UK imports to achieve the most accurate and cost-effective duty rates. We help identify the most favorable classification while ensuring compliance and minimizing import duties.",
    features: ["Cost reduction", "Expert classification", "Duty optimisation"],
  },
  {
    icon: Users,
    title: "Customs Queries and Document Support",
    description:
      "If customs raises a query about your courier import at Heathrow, we explain what’s needed and submit your supporting documents on your behalf. We pass on any further requests and let you know when customs confirms release.",
    features: ["Customs query guidance", "Document submission", "Release updates"],
  },
  {
    icon: Shield,
    title: "Import Duty & VAT Guidance UK",
    description:
      "Comprehensive duty, VAT, and compliance guidance for courier shipments. We provide expert advice on UK customs regulations and help minimize costs while maintaining compliance.",
    features: ["Expert guidance", "Cost minimization", "Regulatory compliance"],
  },
]

export default function ServicesList() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className={`group p-8 bg-card rounded-xl border border-border hover:border-accent hover:shadow-xl transition-all duration-300 aos-fade-up ${isVisible ? 'aos-animate' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 bg-linear-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                  <Icon size={28} className="text-primary" />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-6">{service.description}</p>

                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                      <span className="text-sm text-foreground/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
