"use client";

import { useState } from "react";
import Link from "next/link";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  brand: string;
  links: NavLink[];
  ctaText?: string;
  ctaHref?: string;
  variant?: "light" | "dark";
}

export default function Navbar({
  brand,
  links,
  ctaText = "Get a Free Quote",
  ctaHref = "#contact",
  variant = "light",
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const bg = variant === "dark" ? "bg-brand-dark" : "bg-white";
  const text = variant === "dark" ? "text-white" : "text-brand-dark";
  const border = variant === "dark" ? "border-white/10" : "border-gray-100";

  return (
    <nav className={`${bg} ${text} sticky top-0 z-50 border-b ${border}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            {brand}
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={ctaHref}
              className="rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-orange-light transition-colors"
            >
              {ctaText}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-sm font-medium opacity-80 hover:opacity-100"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={ctaHref}
              className="block rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white text-center hover:bg-brand-orange-light transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {ctaText}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
