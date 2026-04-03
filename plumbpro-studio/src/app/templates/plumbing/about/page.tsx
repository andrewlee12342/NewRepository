import type { Metadata } from "next";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About AcePlumb - Licensed Plumbing Professionals",
  description:
    "Learn about AcePlumb's 18+ years of plumbing experience. Family-owned, licensed, insured, and committed to your satisfaction.",
};

export default function AboutPage() {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-brand-dark sm:text-5xl">
              Family-Owned. Community-Trusted.
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              AcePlumb was founded in 2005 by master plumber John Doe with a
              simple mission: provide honest, reliable plumbing service at fair
              prices. What started as a one-truck operation has grown into the
              area&apos;s most trusted plumbing company.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-brand-dark">
                Why Choose AcePlumb?
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  "Licensed and insured — full liability coverage",
                  "18+ years serving residential and commercial clients",
                  "Upfront pricing — no surprises on your bill",
                  "24/7 emergency service availability",
                  "100% satisfaction guarantee on all work",
                  "Background-checked, drug-tested technicians",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="h-5 w-5 shrink-0 mt-0.5 text-brand-orange"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-brand-dark">
                Our Service Area
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We proudly serve homeowners and businesses throughout the
                greater metro area. Whether you&apos;re downtown or in the
                suburbs, our team is just a phone call away.
              </p>
              <div className="mt-6 rounded-2xl bg-brand-gray p-8 border border-gray-100">
                <p className="font-semibold text-brand-dark">
                  Areas We Serve:
                </p>
                <p className="mt-2 text-gray-600">
                  [City Name], [Suburb 1], [Suburb 2], [Suburb 3], [Suburb 4],
                  and surrounding areas within a 30-mile radius.
                </p>
              </div>
              <div className="mt-6 rounded-2xl bg-brand-gray p-8 border border-gray-100">
                <p className="font-semibold text-brand-dark">
                  Licenses & Certifications:
                </p>
                <p className="mt-2 text-gray-600">
                  State License #PLB-XXXXX &bull; Bonded & Insured &bull; BBB
                  A+ Rated
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA
        headline="Ready to Work With the Best?"
        subheadline="Get your free estimate today — no obligation, no pressure."
        ctaText="Get a Free Estimate"
        ctaHref="/templates/plumbing/contact"
      />
    </>
  );
}
