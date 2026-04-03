import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import ContactForm from "@/components/ContactForm";

export default function PlumbingHome() {
  return (
    <>
      <Hero
        headline="Fast, Reliable Plumbing You Can Trust"
        subheadline="From leaky faucets to full remodels — AcePlumb has been the go-to plumber for homeowners and businesses for over 18 years. Licensed, insured, and available 24/7."
        ctaText="Request Service Now"
        ctaHref="/templates/plumbing/contact"
        secondaryCtaText="Our Services"
        secondaryCtaHref="/templates/plumbing/services"
      />

      <Stats
        stats={[
          { value: "18+", label: "Years in Business" },
          { value: "5,000+", label: "Jobs Completed" },
          { value: "4.9★", label: "Google Rating" },
          { value: "24/7", label: "Emergency Service" },
        ]}
      />

      <Services
        sectionTitle="Our Plumbing Services"
        sectionSubtitle="We handle everything from simple repairs to complex installations."
        services={[
          {
            icon: "🔧",
            title: "General Repairs",
            description:
              "Leaky faucets, running toilets, pipe repairs, and more. We fix it right the first time, every time.",
          },
          {
            icon: "🚿",
            title: "Bathroom & Kitchen Remodels",
            description:
              "Full fixture installation, re-piping, and plumbing rough-in for your renovation projects.",
          },
          {
            icon: "🚨",
            title: "Emergency Service",
            description:
              "Burst pipe at 2 AM? We're on call 24/7 for plumbing emergencies. Fast response, guaranteed.",
          },
          {
            icon: "🏗️",
            title: "New Construction",
            description:
              "Complete plumbing systems for new residential and commercial builds. Code-compliant, inspected, and tested.",
          },
          {
            icon: "🌊",
            title: "Drain Cleaning",
            description:
              "Clogged drains and sewer lines cleared fast with professional hydro-jetting and camera inspection.",
          },
          {
            icon: "🔥",
            title: "Water Heater Service",
            description:
              "Installation, repair, and replacement of tank and tankless water heaters. Same-day service available.",
          },
        ]}
      />

      <Testimonials
        sectionTitle="What Our Customers Say"
        testimonials={[
          {
            quote:
              "AcePlumb came out on a Sunday night for a burst pipe. Had it fixed in under an hour. Can't recommend them enough.",
            name: "David Thompson",
            role: "Homeowner",
            rating: 5,
          },
          {
            quote:
              "We use AcePlumb for all our rental properties. They're always professional, on time, and fairly priced.",
            name: "Linda Martinez",
            role: "Property Manager",
            rating: 5,
          },
          {
            quote:
              "Our kitchen remodel plumbing was done perfectly. They even caught an issue the contractor missed. True professionals.",
            name: "Robert Kim",
            role: "Homeowner",
            rating: 5,
          },
        ]}
      />

      <CTA
        headline="Need a Plumber? We're Ready."
        subheadline="Free estimates on all non-emergency work. No trip charges. No hidden fees."
        ctaText="Get Your Free Estimate"
        ctaHref="/templates/plumbing/contact"
      />

      <ContactForm
        title="Schedule Your Service"
        subtitle="Fill out the form and we'll call you back within 30 minutes during business hours."
        fields={[
          {
            name: "name",
            label: "Your Name",
            type: "text",
            placeholder: "John Smith",
            required: true,
          },
          {
            name: "phone",
            label: "Phone Number",
            type: "tel",
            placeholder: "(555) 123-4567",
            required: true,
          },
          {
            name: "email",
            label: "Email",
            type: "email",
            placeholder: "john@example.com",
          },
          {
            name: "service",
            label: "Service Needed",
            type: "select",
            required: true,
            options: [
              "General Repair",
              "Drain Cleaning",
              "Water Heater",
              "Bathroom/Kitchen Remodel",
              "Emergency Service",
              "New Construction",
              "Other",
            ],
          },
          {
            name: "message",
            label: "Describe Your Issue",
            type: "textarea",
            placeholder: "Tell us what's going on...",
          },
        ]}
      />
    </>
  );
}
