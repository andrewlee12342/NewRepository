import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AcePlumb - Your Trusted Local Plumber",
  description:
    "Professional plumbing services for residential and commercial properties. Licensed, insured, and available 24/7 for emergencies.",
};

const NAV_LINKS = [
  { label: "Home", href: "/templates/plumbing" },
  { label: "Services", href: "/templates/plumbing/services" },
  { label: "About", href: "/templates/plumbing/about" },
  { label: "Contact", href: "/templates/plumbing/contact" },
];

export default function PlumbingTemplateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar
        brand="AcePlumb"
        links={NAV_LINKS}
        ctaText="Call Now: (555) 987-6543"
        ctaHref="tel:5559876543"
      />
      {children}
      <Footer
        brand="AcePlumb"
        tagline="Licensed & insured plumbing professionals serving your community since 2005."
        links={NAV_LINKS}
        phone="(555) 987-6543"
        email="info@aceplumb.com"
      />
    </>
  );
}
