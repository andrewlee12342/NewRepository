import Link from "next/link";

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  backgroundClass?: string;
}

export default function Hero({
  headline,
  subheadline,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  backgroundClass = "bg-gradient-to-br from-brand-blue to-brand-blue-light",
}: HeroProps) {
  return (
    <section className={`${backgroundClass} text-white`}>
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
            {headline}
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/80 max-w-2xl">
            {subheadline}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center rounded-lg bg-brand-orange px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-brand-orange-light transition-colors"
            >
              {ctaText}
            </Link>
            {secondaryCtaText && secondaryCtaHref && (
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                {secondaryCtaText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
