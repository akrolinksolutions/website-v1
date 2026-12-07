"use client";

import { Zap, Shield, TrendingUp, Smile } from "lucide-react";
import { useEffect, useState } from "react";

const reasons = [
  {
    icon: Zap,
    title: "Specialist Courier Import Clearance at Heathrow",
    description:
      "We handle UK import declarations for low- and high-value courier consignments arriving at London Heathrow. We check goods descriptions, values and commodity codes before submitting your declarations electronically.",
  },
  {
    icon: TrendingUp,
    title: "Duty & Cost Optimisation for UK Imports",
    description:
      "We identify the most accurate and cost-effective HS codes for UK imports, minimizing import duties and taxes wherever ethically possible through expert classification.",
  },
  {
    icon: Shield,
    title: "UK Customs and Tariff Expertise",
    description:
      "Our brokers use the UK Trade Tariff to classify your goods and identify the applicable duty rate. We explain what import charges to expect and which documents you’ll need for your courier shipment arriving at Heathrow.",
  },
  {
    icon: Smile,
    title: "UK Courier Import Clearance Support",
    description:
      "We check your paperwork and submit import declarations through the Customs Declaration Service (CDS) for courier shipments arriving at Heathrow. We flag missing details early to help avoid delays and unnecessary costs, and let you know when we receive confirmation of release.",
  },
];

export default function WhyChooseUs() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="py-20 bg-linear-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Why Choose Akrolink Solutions
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Our dedicated team specializes in UK courier imports arriving at London Heathrow. We check
            house air waybill details against your electronic manifest and flag discrepancies before
            submitting your declarations, so you know which consignments need attention and what
            information to provide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className={`flex gap-6 p-8 bg-card rounded-xl border border-border hover:border-accent transition-all duration-300 ${isLoaded ? "animate-fade-in-up" : "opacity-0"
                  }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-linear-to-br from-primary to-accent">
                    <Icon size={24} className="text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-foreground/60 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
