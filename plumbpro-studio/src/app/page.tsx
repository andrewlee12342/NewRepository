import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <>
      <Navbar brand="PlumbPro Studio" links={NAV_LINKS} />

      <Hero
        headline="Websites That Turn Searches Into Service Calls"
        subheadline="We build high-converting websites exclusively for plumbing companies. More calls. More bookings. More revenue. Your website pays for itself in the first month."
        ctaText="Get Your Free Quote"
        ctaHref="#contact"
        secondaryCtaText="View Our Work"
        secondaryCtaHref="#portfolio"
      />

      <Stats
        stats={[
          { value: "150+", label: "Plumber Websites Built" },
          { value: "3x", label: "Avg. Increase in Calls" },
          { value: "48hr", label: "Average Turnaround" },
          { value: "98%", label: "Client Satisfaction" },
        ]}
      />

      <Services
        sectionTitle="Everything Your Plumbing Business Needs Online"
        sectionSubtitle="From design to deployment, we handle it all so you can focus on running your business."
        services={[
          {
            icon: "🌐",
            title: "Custom Website Design",
            description:
              "Mobile-first, fast-loading websites designed specifically for plumbing companies. Optimized to convert visitors into paying customers.",
          },
          {
            icon: "📈",
            title: "Local SEO Optimization",
            description:
              "Rank higher in Google for searches like 'plumber near me'. We build SEO into every page from day one.",
          },
          {
            icon: "📱",
            title: "Online Booking Integration",
            description:
              "Let customers book appointments directly from your website. Works with your existing scheduling software.",
          },
          {
            icon: "⚡",
            title: "Speed & Performance",
            description:
              "Sites that load in under 2 seconds. Slow websites lose customers — we make sure yours never does.",
          },
          {
            icon: "🔧",
            title: "Ongoing Maintenance",
            description:
              "Monthly updates, security patches, and content changes. We keep your site running smoothly year-round.",
          },
          {
            icon: "💬",
            title: "Review Management",
            description:
              "Showcase your best Google reviews automatically. Build trust before customers even pick up the phone.",
          },
        ]}
      />

      <Portfolio
        sectionTitle="Websites That Deliver Results"
        items={[
          {
            title: "Smith & Sons Plumbing",
            category: "Full Website Build",
            description:
              "Complete website redesign for a family-owned plumbing company in Dallas, TX.",
            result: "200% increase in online leads within 60 days",
          },
          {
            title: "RapidFlow Emergency Plumbing",
            category: "Landing Page + SEO",
            description:
              "Emergency plumbing service landing page optimized for local search in Miami, FL.",
            result: "Ranked #1 for 'emergency plumber Miami' in 90 days",
          },
          {
            title: "GreenPipe Eco Plumbing",
            category: "Full Website Build",
            description:
              "Modern website for an eco-friendly plumbing company in Portland, OR.",
            result: "150% more quote requests in the first month",
          },
          {
            title: "AllClear Drain Services",
            category: "Website + Booking System",
            description:
              "Website with integrated online scheduling for drain cleaning specialists in Chicago, IL.",
            result: "40% of bookings now come through the website",
          },
          {
            title: "PipeMaster Commercial",
            category: "Landing Page + SEO",
            description:
              "B2B focused landing page for commercial plumbing contractors in Houston, TX.",
            result: "3x increase in commercial contract inquiries",
          },
          {
            title: "QuickFix Plumbing Co.",
            category: "Full Website Build",
            description:
              "Fast-turnaround website for a growing plumbing company in Phoenix, AZ.",
            result: "Went from 0 to 50 monthly leads in 4 months",
          },
        ]}
      />

      <Testimonials
        sectionTitle="What Plumbing Companies Say About Us"
        testimonials={[
          {
            quote:
              "Our old website was embarrassing. PlumbPro Studio built us something professional that actually brings in calls. Best investment we made this year.",
            name: "Mike Rodriguez",
            role: "Owner",
            company: "Rodriguez Plumbing, Austin TX",
            rating: 5,
          },
          {
            quote:
              "Within 2 months of launching our new site, we had to hire another technician to handle the extra work. The ROI is insane.",
            name: "Sarah Chen",
            role: "Operations Manager",
            company: "FlowRight Services, Denver CO",
            rating: 5,
          },
          {
            quote:
              "They understand plumbing businesses. No other web designer got what we needed — these guys nailed it on the first try.",
            name: "James Walker",
            role: "Owner",
            company: "Walker & Sons Plumbing, Atlanta GA",
            rating: 5,
          },
        ]}
      />

      <Pricing
        sectionTitle="Simple, Transparent Pricing"
        sectionSubtitle="No hidden fees. No long-term contracts. Just results."
        tiers={[
          {
            name: "Starter",
            price: "$1,500",
            description: "Perfect for new plumbing businesses getting online",
            features: [
              "5-page custom website",
              "Mobile responsive design",
              "Basic SEO setup",
              "Contact form",
              "Google Maps integration",
              "2 rounds of revisions",
            ],
            ctaText: "Get Started",
            ctaHref: "#contact",
          },
          {
            name: "Professional",
            price: "$3,500",
            description: "For established plumbers ready to dominate online",
            features: [
              "10-page custom website",
              "Advanced local SEO",
              "Online booking system",
              "Google Reviews integration",
              "Speed optimization",
              "Blog setup",
              "Unlimited revisions",
              "60-day support included",
            ],
            ctaText: "Get Started",
            ctaHref: "#contact",
            popular: true,
          },
          {
            name: "Enterprise",
            price: "$5,000+",
            description: "Multi-location plumbing companies & franchises",
            features: [
              "Unlimited pages",
              "Multi-location SEO",
              "Custom booking platform",
              "CRM integration",
              "Automated review collection",
              "Monthly analytics reports",
              "Priority support",
              "Dedicated account manager",
            ],
            ctaText: "Contact Us",
            ctaHref: "#contact",
          },
        ]}
      />

      <CTA
        headline="Ready to Get More Plumbing Customers?"
        subheadline="Join 150+ plumbing companies that trust PlumbPro Studio. Get a free mockup of your new website — no commitment required."
        ctaText="Get My Free Mockup"
        ctaHref="#contact"
      />

      <ContactForm
        title="Get Your Free Quote"
        subtitle="Tell us about your plumbing business and we'll have a custom proposal in your inbox within 24 hours."
        fields={[
          {
            name: "name",
            label: "Full Name",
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
          },
          {
            name: "budget",
            label: "Budget Range",
            type: "select",
            options: [
              "$1,500 - $2,500",
              "$2,500 - $3,500",
              "$3,500 - $5,000",
              "$5,000+",
            ],
          },
          {
            name: "message",
            label: "Tell us about your project",
            type: "textarea",
            placeholder:
              "We're a plumbing company in [city] looking for a new website...",
            required: true,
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
