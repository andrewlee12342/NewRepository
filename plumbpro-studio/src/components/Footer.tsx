import Link from "next/link";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  brand: string;
  tagline?: string;
  links?: FooterLink[];
  phone?: string;
  email?: string;
}

export default function Footer({
  brand,
  tagline,
  links = [],
  phone,
  email,
}: FooterProps) {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="text-xl font-bold">{brand}</p>
            {tagline && (
              <p className="mt-2 text-sm text-white/60">{tagline}</p>
            )}
          </div>
          {links.length > 0 && (
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-white/40">
                Quick Links
              </p>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/40">
              Contact
            </p>
            <div className="mt-4 space-y-2">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="block text-sm text-white/70 hover:text-white transition-colors"
                >
                  {phone}
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="block text-sm text-white/70 hover:text-white transition-colors"
                >
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} {brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
