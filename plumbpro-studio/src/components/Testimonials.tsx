interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company?: string;
  rating?: number;
}

interface TestimonialsProps {
  sectionTitle: string;
  testimonials: Testimonial[];
}

export default function Testimonials({
  sectionTitle,
  testimonials,
}: TestimonialsProps) {
  return (
    <section id="testimonials" className="py-20 bg-brand-gray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-brand-dark text-center sm:text-4xl">
          {sectionTitle}
        </h2>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white p-8 shadow-sm border border-gray-100"
            >
              {t.rating && (
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-brand-orange text-lg">
                      ★
                    </span>
                  ))}
                </div>
              )}
              <blockquote className="text-gray-700 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6 border-t border-gray-100 pt-4">
                <p className="font-semibold text-brand-dark">{t.name}</p>
                <p className="text-sm text-gray-500">
                  {t.role}
                  {t.company && `, ${t.company}`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
