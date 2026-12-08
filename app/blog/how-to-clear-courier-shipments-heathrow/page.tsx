import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "How to Clear Courier Shipments at Heathrow - Complete Guide",
  description: "Complete guide on how to clear courier shipments at Heathrow Airport. Learn about courier customs clearance, CDS declarations, HS code classification, and UK Border Force requirements for courier shipments.",
  keywords: [
    "how to clear courier shipments at Heathrow",
    "courier customs clearance UK",
    "Heathrow customs clearance",
    "UK courier import clearance",
    "customs clearance Heathrow",
    "courier parcel customs declaration UK",
    "air courier customs clearance",
    "UK import clearance service"
  ],
  openGraph: {
    title: "How to Clear Courier Shipments at Heathrow",
    description: "Complete guide on how to clear courier shipments at Heathrow Airport with Courier customs clearance and CDS declarations.",
    type: "article",
  },
}

export default function BlogPost() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "How to Clear Courier Shipments at Heathrow - Complete Guide",
    "description": "Complete guide on how to clear courier shipments at Heathrow Airport. Learn about courier customs clearance, CDS declarations, HS code classification, and UK Border Force requirements for courier shipments.",
    "image": "https://www.akrolinksolutions.com/customs-clearance-logistics-warehouse-heathrow.jpg",
    "author": {
      "@type": "Organization",
      "name": "Akrolink Solutions",
      "url": "https://www.akrolinksolutions.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Akrolink Solutions",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.akrolinksolutions.com/logoWithBg.png"
      }
    },
    "datePublished": "2025-01-15",
    "dateModified": "2025-01-15",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.akrolinksolutions.com/blog/how-to-clear-courier-shipments-heathrow"
    }
  };

  return (
    <main className="pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors mb-8"
          aria-label="Return to homepage"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How to Clear Courier Shipments at Heathrow : Complete Guide
          </h1>
        </header>

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-foreground/90 font-medium mb-6">
            This guide explains how UK import clearance works for courier shipments arriving at London Heathrow. It covers the documents you’ll need, how your broker submits an import declaration through the Customs Declaration Service (CDS), what to expect if customs checks your shipment and how to arrange collection after release.
          </p>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
            How Courier Import Clearance Works at Heathrow
          </h2>
          <p>
            For courier shipments arriving at London Heathrow, your appointed customs broker uses the invoice and air waybill details to prepare and submit your UK import declaration. A courier handler receives the goods at the airport. Once customs release is confirmed, your courier can arrange collection and onward delivery.
          </p>

          <div className="bg-accent/10 border-l-4 border-accent p-6 my-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-accent mt-1" size={24} />
              <div>
                <h3 className="font-bold text-foreground mb-2">Quick Fact</h3>
                <p className="text-foreground/80">
                  Your customs broker can start preparing your UK import declaration before your courier shipment lands at Heathrow. Sending your invoice and air waybill details in advance gives your broker time to flag any missing information.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
            Step-by-Step Courier Customs Clearance Process
          </h2>

          <div className="space-y-6 my-8">
            <div className="border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Prepare CDS Customs Declaration</h3>
                  <p>
                    Submit your customs declaration through the UK's CDS (Customs Declaration Service) system. This is mandatory for all air courier shipments entering the UK. You'll need detailed product information, HS codes, and commercial invoices.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">HS Code Classification for UK Imports</h3>
                  <p>
                    Assign the correct HS (Harmonized System) code to your products. Proper classification is crucial for determining import duty rates and ensuring compliance with UK customs regulations.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Customs Checks and Release</h3>
                  <p>
                    Customs officials may review your declaration, request supporting documents or inspect your shipment. Your broker can submit the requested paperwork on your behalf and let you know when customs confirms release.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Payment of Import Duty and VAT</h3>
                  <p>
                    Pay applicable import duty, VAT, and any additional charges. The amount depends on the HS code classification and the product's value.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold shrink-0">
                  5
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Collection and Onward Delivery</h3>
                  <p>
                    Once customs confirms release, your courier can arrange collection from the courier handler at Heathrow and delivery to the recipient.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
            Common Challenges with Courier Customs Clearance
          </h2>

          <div className="bg-card border border-border rounded-lg p-6 my-8">
            <h3 className="text-xl font-bold text-foreground mb-4">Why Shipments Get Held at Customs</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <AlertCircle className="text-accent shrink-0 mt-1" size={20} />
                <span><strong>Incorrect HS Code Classification:</strong> Wrong commodity codes can delay clearance and result in incorrect duty calculations.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertCircle className="text-accent shrink-0 mt-1" size={20} />
                <span><strong>Missing Documentation:</strong> Incomplete CDS customs declarations or missing commercial invoices cause delays.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertCircle className="text-accent shrink-0 mt-1" size={20} />
                <span><strong>Prohibited Items:</strong> Certain items are restricted or banned from UK import, requiring special licensing.</span>
              </li>
              <li className="flex items-start gap-3">
                <AlertCircle className="text-accent shrink-0 mt-1" size={20} />
                <span><strong>UK Border Force Inspections:</strong> Random or risk-based inspections can temporarily hold shipments.</span>
              </li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
            Benefits of Using a UK Customs Broker
          </h2>

          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="bg-accent/10 border border-accent rounded-lg p-6">
              <CheckCircle className="text-accent mb-3" size={28} />
              <h3 className="font-bold text-foreground mb-2">Expert HS Code Classification</h3>
              <p className="text-foreground/80">
                Professional UK customs brokers have in-depth knowledge of HS code classification, ensuring accurate duty optimization for your imports.
              </p>
            </div>
            <div className="bg-accent/10 border border-accent rounded-lg p-6">
              <CheckCircle className="text-accent mb-3" size={28} />
              <h3 className="font-bold text-foreground mb-2">Pre-Arrival Document Checks</h3>
              <p className="text-foreground/80">
                Your broker can review your invoice and air waybill details before your shipment arrives at Heathrow. This gives you time to correct paperwork errors that could delay collection and lead to extra storage charges.
              </p>
            </div>
            <div className="bg-accent/10 border border-accent rounded-lg p-6">
              <CheckCircle className="text-accent mb-3" size={28} />
              <h3 className="font-bold text-foreground mb-2">Support During Customs Checks</h3>
              <p className="text-foreground/80">
                If customs requests documents during a shipment check, your broker can explain what’s needed, submit the paperwork on your behalf and pass on updates as they become available.
              </p>
            </div>
            <div className="bg-accent/10 border border-accent rounded-lg p-6">
              <CheckCircle className="text-accent mb-3" size={28} />
              <h3 className="font-bold text-foreground mb-2">Duty Optimization</h3>
              <p className="text-foreground/80">
                Professionals help minimize import duty through proper HS code classification and duty optimization strategies.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
            How Akrolink Solutions Can Help
          </h2>
          <p>
            Akrolink Solutions is an independent UK customs broker specializing in air courier imports arriving at London Heathrow. We support courier companies and freight forwarders with both low- and high-value consignments.
          </p>
          <ul className="list-disc list-inside space-y-2 my-6">
            <li>Pre-arrival checks of invoices, manifests and house air waybill details.</li>
            <li>Commodity classification and guidance on the import duty and VAT applicable to your goods.</li>
            <li>Import declarations prepared and submitted on your behalf through the Customs Declaration Service (CDS).</li>
            <li>Customs query support to explain document requests and submit the supporting paperwork.</li>
            <li>Shipment updates to keep you informed and let you know when customs confirms release.</li>
          </ul>

          <div className="bg-primary/10 border border-primary rounded-lg p-8 my-12 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Need Help Clearing a Courier Shipment at Heathrow?
            </h3>
            <p className="text-lg text-foreground/80 mb-6">
              Tell us what you’re importing and when your shipment is due at London Heathrow. We’ll provide a clearance quote. Once you appoint us, our team will check your documents, submit your UK import declaration and keep you updated on your shipment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/free-quote"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                Get Free Quote
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-medium"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  )
}
