import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title:
    "Web Design for Plumbers | Websites That Generate Calls | PlumbPro Studio",
  description:
    "Professional website design for plumbing companies. We build SEO-optimized, mobile-friendly websites that turn Google searches into phone calls. Get a free mockup today.",
  keywords: [
    "web design for plumbers",
    "plumber website design",
    "plumbing company website",
    "plumber web designer",
    "plumbing website builder",
    "plumber marketing",
    "plumber SEO",
  ],
  openGraph: {
    title: "Web Design for Plumbers | PlumbPro Studio",
    description:
      "Websites that generate calls for plumbing companies. See our work and get a free mockup.",
    type: "website",
  },
};

const NAV_LINKS = [
  { label: "Why Us", href: "#why-us" },
  { label: "Results", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function WebDesignForPlumbers() {
  return (
    <>
      <Navbar brand="PlumbPro Studio" links={NAV_LINKS} />

      <Hero
        headline="Web Design for Plumbers That Actually Generates Calls"
        subheadline="Most plumber websites look outdated and don't rank on Google. We build fast, modern websites specifically for plumbing companies — designed to turn searches into service calls."
        ctaText="Get a Free Mockup"
        ctaHref="#contact"
        secondaryCtaText="See Pricing"
        secondaryCtaHref="#pricing"
      />

      <Stats
        stats={[
          { value: "150+", label: "Plumber Sites Built" },
          { value: "3x", label: "More Calls on Average" },
          { value: "#1", label: "Google Rankings" },
          { value: "48hr", label: "Turnaround Time" },
        ]}
      />

      {/* Problem-Agitation section — SEO-rich content */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              Is Your Plumbing Website Costing You Customers?
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              When homeowners search &ldquo;plumber near me,&rdquo; they pick
              from the first 3 results. If your website is slow, outdated, or
              doesn&apos;t show up at all — you&apos;re handing those customers
              to your competition.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                problem: "Outdated Design",
                detail:
                  "A website from 2015 tells customers you're behind the times. First impressions happen in 3 seconds.",
              },
              {
                problem: "Not Mobile-Friendly",
                detail:
                  "78% of local searches happen on phones. If your site doesn't work on mobile, you're invisible.",
              },
              {
                problem: "Zero SEO",
                detail:
                  "Without proper SEO, your site won't rank for 'plumber in [your city]'. No ranking = no traffic = no calls.",
              },
            ].map((item) => (
              <div
                key={item.problem}
                className="rounded-2xl border border-red-100 bg-red-50 p-8"
              >
                <h3 className="text-lg font-semibold text-red-800">
                  {item.problem}
                </h3>
                <p className="mt-3 text-sm text-red-700/80">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Services
        sectionTitle="What You Get With a PlumbPro Website"
        sectionSubtitle="Every website we build is engineered to rank on Google and convert visitors into calls."
        services={[
          {
            icon: "🎨",
            title: "Custom Design for Your Brand",
            description:
              "No cookie-cutter templates. Your website matches your brand, your service area, and your target customers.",
          },
          {
            icon: "📱",
            title: "Mobile-First & Lightning Fast",
            description:
              "Every site loads in under 2 seconds and looks perfect on phones, tablets, and desktops.",
          },
          {
            icon: "🔍",
            title: "Built-In Local SEO",
            description:
              "We optimize every page for 'plumber in [your city]' searches. Schema markup, meta tags, and content strategy included.",
          },
          {
            icon: "📞",
            title: "Click-to-Call Everywhere",
            description:
              "Your phone number is prominent on every page with tap-to-call buttons. Make it effortless for customers to reach you.",
          },
          {
            icon: "⭐",
            title: "Google Reviews Integration",
            description:
              "We pull in your best Google reviews automatically so visitors see social proof before they even scroll.",
          },
          {
            icon: "📊",
            title: "Analytics & Tracking",
            description:
              "Know exactly how many people visit your site, where they come from, and how many call. Data-driven decisions.",
          },
        ]}
      />

      <Testimonials
        sectionTitle="Plumbers Who Switched to PlumbPro"
        testimonials={[
          {
            quote:
              "We were spending $2,000/month on Google Ads with a terrible website. After PlumbPro rebuilt our site, we cut ads to $500 and get MORE calls from organic traffic.",
            name: "Mike Rodriguez",
            role: "Owner",
            company: "Rodriguez Plumbing, Austin TX",
            rating: 5,
          },
          {
            quote:
              "I was skeptical about paying for a website when I could use Wix. But the difference in quality and the calls we get now... it's not even comparable. This site pays for itself every week.",
            name: "Sarah Chen",
            role: "Operations Manager",
            company: "FlowRight Services, Denver CO",
            rating: 5,
          },
          {
            quote:
              "Our old web designer didn't understand plumbing. PlumbPro gets it. The copy, the layout, the SEO — everything is built for our industry.",
            name: "James Walker",
            role: "Owner",
            company: "Walker & Sons Plumbing, Atlanta GA",
            rating: 5,
          },
        ]}
      />

      <Pricing
        sectionTitle="Plumber Website Pricing"
        sectionSubtitle="Flat-rate pricing. No hourly billing. No surprise invoices."
        tiers={[
          {
            name: "Starter",
            price: "$1,500",
            description: "Get online fast with a professional site",
            features: [
              "5-page custom website",
              "Mobile responsive",
              "Basic local SEO",
              "Contact form + click-to-call",
              "Google Maps embed",
              "2 rounds of revisions",
              "Delivered in 1 week",
            ],
            ctaText: "Get Started",
            ctaHref: "#contact",
          },
          {
            name: "Growth",
            price: "$3,500",
            description: "Dominate local search and get more calls",
            features: [
              "10-page custom website",
              "Advanced local SEO (10 keywords)",
              "Google Reviews integration",
              "Online booking/scheduling",
              "Blog with 3 starter posts",
              "Speed optimization (<2s load)",
              "Unlimited revisions",
              "60-day support",
            ],
            ctaText: "Get Started",
            ctaHref: "#contact",
            popular: true,
          },
          {
            name: "Dominate",
            price: "$5,000+",
            description: "For multi-location or franchise plumbing companies",
            features: [
              "Unlimited pages",
              "Multi-location SEO strategy",
              "Custom booking platform",
              "CRM + email integration",
              "Monthly content updates",
              "Quarterly SEO reports",
              "Priority support",
              "Dedicated account manager",
            ],
            ctaText: "Let's Talk",
            ctaHref: "#contact",
          },
        ]}
      />

      {/* FAQ section — great for SEO */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-brand-dark text-center sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-12 space-y-8">
            {[
              {
                q: "How long does it take to build a plumber website?",
                a: "Most websites are delivered within 1-2 weeks. Our Growth package typically takes 10-14 business days. Rush delivery is available for an additional fee.",
              },
              {
                q: "Do I need to provide content and photos?",
                a: "We handle everything. We write SEO-optimized copy tailored to your plumbing business and service area. If you have photos of your team and work, great — if not, we use professional stock imagery.",
              },
              {
                q: "Will my website rank on Google?",
                a: "Every site we build includes on-page SEO best practices. Our Growth and Dominate packages include keyword research and optimization targeting 'plumber in [your city]' searches. Most clients see first-page rankings within 60-90 days.",
              },
              {
                q: "What about hosting and maintenance?",
                a: "We offer optional hosting and maintenance plans starting at $99/month. This includes hosting, SSL, security updates, monthly content updates, and priority support.",
              },
              {
                q: "Can I update the website myself?",
                a: "Yes. We can set up a simple content management system so you can update text, images, and blog posts without any coding knowledge.",
              },
              {
                q: "What if I'm not happy with the design?",
                a: "Our Growth package includes unlimited revisions. We work with you until you're 100% satisfied. We've never had a client walk away unhappy.",
              },
            ].map((item) => (
              <div key={item.q}>
                <h3 className="text-lg font-semibold text-brand-dark">
                  {item.q}
                </h3>
                <p className="mt-2 text-gray-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        headline="Get a Free Mockup of Your New Plumber Website"
        subheadline="See what your plumbing company could look like online — no commitment, no credit card required."
        ctaText="Get My Free Mockup"
        ctaHref="#contact"
      />

      <ContactForm
        title="Get Your Free Mockup"
        subtitle="Tell us about your plumbing company and we'll design a free mockup of your new website. No strings attached."
        fields={[
          {
            name: "name",
            label: "Your Name",
            type: "text",
            placeholder: "John Smith",
            required: true,
          },
          {
            name: "email",
            label: "Email",
            type: "email",
            placeholder: "john@myplumbingco.com",
            required: true,
          },
          {
            name: "phone",
            label: "Phone",
            type: "tel",
            placeholder: "(555) 123-4567",
          },
          {
            name: "company",
            label: "Company Name",
            type: "text",
            placeholder: "ABC Plumbing LLC",
            required: true,
          },
          {
            name: "city",
            label: "City / Service Area",
            type: "text",
            placeholder: "Austin, TX",
            required: true,
          },
          {
            name: "website",
            label: "Current Website (if any)",
            type: "text",
            placeholder: "www.myplumbingco.com",
          },
          {
            name: "message",
            label: "Anything else we should know?",
            type: "textarea",
            placeholder:
              "Tell us about your business, what services you offer, what you'd like your website to do...",
          },
        ]}
      />

      <Footer
        brand="PlumbPro Studio"
        tagline="Premium websites for plumbing companies that want to grow."
        links={NAV_LINKS}
        phone="(555) 000-0000"
        email="hello@plumbprostudio.com"
      />
    </>
  );
}
