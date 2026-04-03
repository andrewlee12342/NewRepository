import Link from "next/link";

interface CTAProps {
  headline: string;
  subheadline?: string;
  ctaText: string;
  ctaHref: string;
}

export default function CTA({
  headline,
  subheadline,
  ctaText,
  ctaHref,
}: CTAProps) {
  return (
    <section className="bg-brand-blue py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {headline}
        </h2>
        {subheadline && (
          <p className="mt-4 text-lg text-white/70">{subheadline}</p>
        )}
        <div className="mt-10">
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-lg bg-brand-orange px-10 py-4 text-lg font-semibold text-white shadow-lg hover:bg-brand-orange-light transition-colors"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}
