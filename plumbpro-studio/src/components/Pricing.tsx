import Link from "next/link";

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  popular?: boolean;
}

interface PricingProps {
  sectionTitle: string;
  sectionSubtitle?: string;
  tiers: PricingTier[];
}

export default function Pricing({
  sectionTitle,
  sectionSubtitle,
  tiers,
}: PricingProps) {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
            {sectionTitle}
          </h2>
          {sectionSubtitle && (
            <p className="mt-4 text-lg text-gray-600">{sectionSubtitle}</p>
          )}
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 ${
                tier.popular
                  ? "bg-brand-blue text-white ring-2 ring-brand-orange shadow-xl scale-105"
                  : "bg-white border border-gray-200 shadow-sm"
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-brand-orange px-4 py-1 text-xs font-bold text-white uppercase tracking-wide">
                  Most Popular
                </span>
              )}
              <h3
                className={`text-xl font-bold ${tier.popular ? "text-white" : "text-brand-dark"}`}
              >
                {tier.name}
              </h3>
              <p
                className={`mt-2 text-sm ${tier.popular ? "text-white/70" : "text-gray-500"}`}
              >
                {tier.description}
              </p>
              <p className="mt-6">
                <span className="text-4xl font-bold">{tier.price}</span>
              </p>
              <ul className="mt-8 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className={`h-5 w-5 shrink-0 mt-0.5 ${tier.popular ? "text-brand-orange" : "text-green-500"}`}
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
                    <span
                      className={`text-sm ${tier.popular ? "text-white/90" : "text-gray-600"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href={tier.ctaHref}
                className={`mt-8 block rounded-lg px-6 py-3 text-center text-sm font-semibold transition-colors ${
                  tier.popular
                    ? "bg-brand-orange text-white hover:bg-brand-orange-light"
                    : "bg-brand-blue text-white hover:bg-brand-blue-light"
                }`}
              >
                {tier.ctaText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
