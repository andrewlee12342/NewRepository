import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PlumbPro Studio | Premium Websites for Plumbing Companies",
    template: "%s | PlumbPro Studio",
  },
  description:
    "We build high-converting websites for plumbing companies. Get more calls, more bookings, and more revenue with a website designed specifically for plumbers.",
  keywords: [
    "plumber website design",
    "plumbing company website",
    "web design for plumbers",
    "plumber SEO",
    "plumbing marketing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
