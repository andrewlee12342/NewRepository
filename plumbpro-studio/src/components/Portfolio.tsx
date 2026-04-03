interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  result?: string;
}

interface PortfolioProps {
  sectionTitle: string;
  items: PortfolioItem[];
}

export default function Portfolio({ sectionTitle, items }: PortfolioProps) {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-brand-dark text-center sm:text-4xl">
          {sectionTitle}
        </h2>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-brand-blue to-brand-blue-light flex items-center justify-center">
                <span className="text-white/40 text-sm font-medium">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                {item.result && (
                  <p className="mt-3 text-sm font-medium text-brand-orange">
                    {item.result}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
