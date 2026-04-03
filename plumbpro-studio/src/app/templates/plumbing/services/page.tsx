import type { Metadata } from "next";
import Services from "@/components/Services";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Plumbing Services - AcePlumb",
  description:
    "Full-service residential and commercial plumbing: repairs, drain cleaning, water heaters, remodels, new construction, and 24/7 emergency service.",
};

const DETAILED_SERVICES = [
  {
    icon: "🔧",
    title: "General Plumbing Repairs",
    description:
      "Faucet repairs, toilet fixes, pipe patching, garbage disposal installation, and all common household plumbing issues. We show up on time and fix it right.",
  },
  {
    icon: "🚿",
    title: "Bathroom & Kitchen Plumbing",
    description:
      "Fixture installation, sink and faucet replacement, shower valve repair, dishwasher hookups, and complete rough-in plumbing for remodels.",
  },
  {
    icon: "🌊",
    title: "Drain Cleaning & Sewer",
    description:
      "Professional drain clearing with hydro-jetting, video camera sewer inspection, root removal, and sewer line repair or replacement.",
  },
  {
    icon: "🔥",
    title: "Water Heater Services",
    description:
      "Tank and tankless water heater installation, repair, and replacement. Same-day service available. We work with all major brands.",
  },
  {
    icon: "🏗️",
    title: "New Construction Plumbing",
    description:
      "Complete plumbing systems for new residential and commercial buildings. We handle design, installation, and inspection coordination.",
  },
  {
    icon: "🚨",
    title: "24/7 Emergency Service",
    description:
      "Burst pipes, major leaks, sewer backups, and gas line emergencies. Our emergency team is dispatched within 30 minutes of your call.",
  },
  {
    icon: "💧",
    title: "Water Treatment & Filtration",
    description:
      "Whole-house water filtration, water softeners, and reverse osmosis systems. Improve your water quality and protect your plumbing.",
  },
  {
    icon: "🏢",
    title: "Commercial Plumbing",
    description:
      "Restaurants, offices, retail spaces, and industrial facilities. Maintenance contracts available for ongoing commercial plumbing needs.",
  },
  {
    icon: "♻️",
    title: "Re-Piping Services",
    description:
      "Complete or partial re-piping for older homes with galvanized, polybutylene, or failing copper pipes. Upgrade to modern PEX or copper.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-brand-blue to-brand-blue-light text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Our Plumbing Services
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-2xl">
            From a dripping faucet to a full commercial build-out, AcePlumb
            has the tools, training, and experience to handle any plumbing job.
          </p>
        </div>
      </section>

      <Services
        sectionTitle="Full-Service Plumbing Solutions"
        sectionSubtitle="Every service backed by our 100% satisfaction guarantee."
        services={DETAILED_SERVICES}
      />

      <section className="py-20 bg-brand-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-brand-dark text-center sm:text-4xl">
            Our Process
          </h2>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-4">
            {[
              {
                step: "1",
                title: "Call or Book Online",
                desc: "Reach us 24/7 by phone or submit a request through our website.",
              },
              {
                step: "2",
                title: "Free Diagnosis",
                desc: "Our technician arrives, diagnoses the issue, and gives you an upfront quote.",
              },
              {
                step: "3",
                title: "Expert Repair",
                desc: "We complete the work efficiently with quality parts and clean up after ourselves.",
              },
              {
                step: "4",
                title: "Guaranteed Results",
                desc: "Every job is backed by our warranty. If it's not right, we'll make it right.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto h-14 w-14 rounded-full bg-brand-orange text-white flex items-center justify-center text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        headline="Need Plumbing Service?"
        subheadline="Free estimates on all non-emergency work. Call now or book online."
        ctaText="Book Your Service"
        ctaHref="/templates/plumbing/contact"
      />
    </>
  );
}
